import {
  FunnelStage,
  FunnelBenchmarks,
  FunnelMetricDef,
  TrafficSource,
  recommendStageStatus,
  computeConversionRate,
  computePriorities,
  getStageNextStep,
  METRIC_DEFS,
  ORGANIC_METRIC_DEFS,
  computeDerivedMetrics,
} from "./types";

// --- CSV parsing helpers ---

const detectDelimiter = (text: string): string => {
  const firstLine = text.split(/\r?\n/, 1)[0] || "";
  const semis = (firstLine.match(/;/g) || []).length;
  const commas = (firstLine.match(/,/g) || []).length;
  return semis > commas ? ";" : ",";
};

const parseCsvRows = (text: string, delim: string): string[][] => {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delim) {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
};

const normalizeHeader = (h: string): string =>
  h
    .replace(/^\uFEFF/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const parseNum = (raw: string | undefined): number => {
  if (!raw) return 0;
  const cleaned = raw.replace(/[^0-9.\-]/g, "");
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : n;
};

// Map metric lines from the official Funnel Tracking sheet (#1 through #26)
// into our Funnel Stages for the audit & bottleneck ranker.
const METRIC_TO_STAGE: { key: string; regex: RegExp }[] = [
  {
    key: "Ad Clicks",
    regex: /n.? of clicks|outbound click|link click|clicks|click|ad click/,
  },
  {
    key: "Landing Page Views",
    regex: /landing page view|n.? of landing page views|page view/,
  },
  {
    key: "Leads / Opt-ins",
    regex: /n.? of leads|leads?|opt.?in rate|optin rate/,
  },
  {
    key: "VSL Watchers",
    regex: /vsl watch|video watch|watch rate|watcher/,
  },
  {
    key: "Calendar Page Views",
    regex: /n.? of calendar page view|calendar page view|calendar view/,
  },
  {
    key: "Booked Calls",
    regex: /n.? of bookings|booking|booked/,
  },
  {
    key: "Showed Calls",
    regex: /n.? of people who showed.?up|showed.?up|show.?up rate|attended/,
  },
  {
    key: "Closed Deals",
    regex: /n.? of deals closed|deals? closed|close rate|won/,
  },
];

const matchStageKey = (text: string): string | null => {
  const norm = normalizeHeader(text);
  for (const m of METRIC_TO_STAGE) {
    if (m.regex.test(norm)) return m.key;
  }
  return null;
};

// --- main import: supports both native Funnel Tracking spreadsheet format and generic exports ---

export const parseFunnelCsv = (
  csvText: string,
  benchmarks: FunnelBenchmarks,
  targetColumn?: string, // e.g. "MTD" (Column J / Column 9), "Week 1", "Week 2", "Week 3", "Week 4", or explicit column letter/index
): FunnelStage[] => {
  const delim = detectDelimiter(csvText);
  const rows = parseCsvRows(csvText, delim);
  if (rows.length < 2) return [];

  const targets: Record<string, number> = {
    "Ad Clicks": 100,
    "Landing Page Views": benchmarks.targetLandingPageViewRate,
    "Leads / Opt-ins": benchmarks.targetOptInRate,
    "VSL Watchers": benchmarks.targetVslWatchRate,
    "Calendar Page Views": benchmarks.targetCalendarViewRate,
    "Booked Calls": benchmarks.targetBookingCompletionRate,
    "Showed Calls": benchmarks.targetShowRate,
    "Closed Deals": benchmarks.targetCloseRate,
  };

  const stamp = Date.now();
  const collected = new Map<string, number>();
  let vslWatchRate = 0; // percentage, used to derive VSL Watchers from Leads

  // Check if this is the official Funnel Tracking Sheet:
  // Row contains section (ADVERTISING, FUNNNEL, SALES, PROFITABILITY) or metric names in col 2/3
  const isOfficialFormat = rows.some((r) =>
    r.some((c) =>
      /nº of leads|landing page view|nº of bookings|nº of deals closed|nº of clicks/i.test(
        c,
      ),
    ),
  );

  if (isOfficialFormat) {
    let headerRowIdx = rows.findIndex((r) =>
      r.some((c) => /metric|kpi target/i.test(c)),
    );
    if (headerRowIdx === -1) headerRowIdx = 0;
    const headerRow = rows[headerRowIdx].map(normalizeHeader);

    const findCol = (re: RegExp) => headerRow.findIndex((h) => re.test(h));

    // Determine target column index
    let dataCol = -1;
    if (targetColumn) {
      const colNorm = targetColumn.toLowerCase().trim();
      // Handle letter names like "Column J", "J", "Col J"
      if (/^[a-z]$/.test(colNorm)) {
        dataCol = colNorm.charCodeAt(0) - 97;
      } else if (/col(umn)?\s*([a-z])/i.test(colNorm)) {
        const match = colNorm.match(/col(umn)?\s*([a-z])/i);
        if (match && match[2]) {
          dataCol = match[2].toLowerCase().charCodeAt(0) - 97;
        }
      } else {
        // Try matching header title
        dataCol = findCol(new RegExp(`^${colNorm.replace(/[^a-z0-9]/g, "")}$`));
        if (dataCol === -1) {
          dataCol = findCol(new RegExp(colNorm.replace(/[^a-z0-9]/g, "")));
        }
      }
    }

    // Default priority if column wasn't specified or found
    if (dataCol === -1 || dataCol < 0) {
      dataCol = findCol(/^mtd$/);
      if (dataCol === -1) dataCol = findCol(/week 4/);
      if (dataCol === -1) dataCol = findCol(/week 1/);
      if (dataCol === -1) dataCol = 9; // Column J index (0-indexed 9)
    }

    // Metric column
    let metricCol = findCol(/metric/);
    if (metricCol === -1) metricCol = 2; // standard sheet index

    for (let i = headerRowIdx + 1; i < rows.length; i++) {
      const row = rows[i];
      const metricLabel = row[metricCol] || row[1] || "";
      const val = parseNum(row[dataCol]);
      if (val <= 0) continue;

      // Map specific row metrics to stages (prioritise counts over rates)
      if (/nº of clicks|clicks/i.test(metricLabel)) {
        if (!collected.has("Ad Clicks")) collected.set("Ad Clicks", val);
      } else if (/landing page view/i.test(metricLabel)) {
        collected.set("Landing Page Views", val);
      } else if (/nº of leads|leads/i.test(metricLabel)) {
        collected.set("Leads / Opt-ins", val);
      } else if (/vsl watch/i.test(metricLabel)) {
        vslWatchRate = val;
      } else if (
        /nº of calendar page view|calendar page view/i.test(metricLabel)
      ) {
        collected.set("Calendar Page Views", val);
      } else if (/nº of bookings|bookings/i.test(metricLabel)) {
        collected.set("Booked Calls", val);
      } else if (/nº of people who showed|showed/i.test(metricLabel)) {
        collected.set("Showed Calls", val);
      } else if (/nº of deals closed|deals closed/i.test(metricLabel)) {
        collected.set("Closed Deals", val);
      }
    }

    // Derive VSL Watchers from Leads × VSL Watch Rate (if not already a count)
    if (
      !collected.has("VSL Watchers") &&
      vslWatchRate > 0 &&
      collected.has("Leads / Opt-ins")
    ) {
      const leads = collected.get("Leads / Opt-ins")!;
      collected.set("VSL Watchers", Math.round((leads * vslWatchRate) / 100));
    }
  } else {
    // Standard row-based or column-based format
    const headerCells = rows[0].map(normalizeHeader);
    const dataRows = rows
      .slice(1)
      .filter(
        (r) => Array.isArray(r) && r.some((c) => (c || "").trim() !== ""),
      );

    let stageCol = -1;
    let volumeCol = -1;
    headerCells.forEach((h, i) => {
      if (stageCol === -1 && /stage|step|funnel|metric/.test(h)) stageCol = i;
      if (
        volumeCol === -1 &&
        /volume|count|number|total|value|stats|week/.test(h)
      )
        volumeCol = i;
    });

    if (stageCol >= 0 && volumeCol >= 0) {
      for (const row of dataRows) {
        const stageLabel = (row[stageCol] || "").trim();
        const matched = matchStageKey(stageLabel) || stageLabel;
        const vol = parseNum(row[volumeCol]);
        if (vol > 0) collected.set(matched, vol);
      }
    } else {
      headerCells.forEach((h, i) => {
        const matched = matchStageKey(h);
        if (matched) {
          const vol = parseNum(dataRows[0]?.[i]);
          if (vol > 0) collected.set(matched, vol);
        }
      });
    }
  }

  if (collected.size === 0) return [];

  const order = [
    "Ad Clicks",
    "Landing Page Views",
    "Leads / Opt-ins",
    "VSL Watchers",
    "Calendar Page Views",
    "Booked Calls",
    "Showed Calls",
    "Closed Deals",
  ];

  const stages: FunnelStage[] = order
    .filter((k) => collected.has(k))
    .map((key, i, arr) => {
      const volume = collected.get(key)!;
      const prevKey = i === 0 ? key : arr[i - 1];
      const prevVolume = collected.get(prevKey) || volume;
      const conv = computeConversionRate(volume, prevVolume);
      const target = targets[key] || 0;
      const status = recommendStageStatus(conv, target);
      return {
        id: `csv-${stamp}-${i}`,
        stageName: key,
        volume,
        conversionRate: Math.round(conv * 10) / 10,
        targetRate: target,
        status,
        priority: 0,
        nextStep: getStageNextStep(key, status),
        notes: "Imported from Funnel Tracking Sheet — auto-classified.",
      } as FunnelStage;
    });

  return computePriorities(stages);
};

// Recompute conversion rates + status + priorities after an edit
export const recomputeStages = (stages: FunnelStage[]): FunnelStage[] => {
  const updated = stages.map((s, i) => {
    const prevVolume = i === 0 ? s.volume : stages[i - 1].volume;
    const conv = computeConversionRate(s.volume, prevVolume);
    const status = recommendStageStatus(conv, s.targetRate);
    return {
      ...s,
      conversionRate: Math.round(conv * 10) / 10,
      status,
      nextStep: getStageNextStep(s.stageName, status),
    } as FunnelStage;
  });
  return computePriorities(updated);
};

// --- shared CSV export for the audit table ---

const csvCell = (v: string | number): string => {
  const s = String(v ?? "");
  if (s !== "" && /^[0-9.\-]+$/.test(s)) return s;
  return `"${s.replace(/"/g, '""')}"`;
};

export const FUNNEL_CSV_HEADERS: string[] = [
  "Funnel Stage",
  "Volume",
  "Conversion Rate (%)",
  "Target Rate (%)",
  "Status",
  "Priority",
  "Next Step",
  "Notes",
];

export const stageToCsvRow = (s: FunnelStage): (string | number)[] => [
  s.stageName,
  s.volume,
  s.conversionRate,
  s.targetRate,
  s.status,
  s.priority,
  s.nextStep,
  s.notes,
];

export const buildFunnelCsv = (stages: FunnelStage[]): string =>
  [FUNNEL_CSV_HEADERS, ...stages.map(stageToCsvRow)]
    .map((r) => r.map(csvCell).join(","))
    .join("\n");

// --- Full VSL Funnel Tracking metrics CSV (all 26 metrics across 4 sections) ---

export const FUNNEL_METRICS_CSV_HEADERS = [
  "Section",
  "#",
  "Metric",
  "KPI Target Range",
  "Example Stats (1 week)",
  "Week 1 (Mon-Sun)",
  "Week 2 (Mon-Sun)",
  "Week 3 (Mon-Sun)",
  "Week 4 (Mon-Sun)",
  "MTD",
];

// Build the metric list for the selected traffic source — paid advertising
// metrics (#1-9), organic social metrics (#40-50), or both — always followed
// by the shared downstream funnel (#10-26).
const buildMetricList = (trafficSource: TrafficSource): FunnelMetricDef[] => {
  const list: FunnelMetricDef[] = [];
  if (trafficSource === "ads" || trafficSource === "both") {
    list.push(...METRIC_DEFS.filter((m) => m.section === "ADVERTISING"));
  }
  if (trafficSource === "organic" || trafficSource === "both") {
    list.push(...ORGANIC_METRIC_DEFS);
  }
  list.push(...METRIC_DEFS.filter((m) => m.section !== "ADVERTISING"));
  return list;
};

export const buildMetricsCsv = (
  values: Record<number, string>,
  exampleStats: Record<number, string>,
  targetRanges?: Record<number, string>,
  trafficSource: TrafficSource = "ads",
): string => {
  const computed = computeDerivedMetrics(values, trafficSource);
  const list = buildMetricList(trafficSource);
  const rows: (string | number)[][] = [
    FUNNEL_METRICS_CSV_HEADERS,
    ...list.map((m) => [
      m.section,
      m.id,
      m.name,
      targetRanges?.[m.id] ?? m.targetRange,
      exampleStats[m.id] ?? "",
      computed[m.id] ?? values[m.id] ?? "",
      "",
      "",
      "",
      "",
    ]),
  ];
  return rows.map((r) => r.map(csvCell).join(",")).join("\n");
};

export const downloadMetricsCsv = (
  values: Record<number, string>,
  exampleStats: Record<number, string>,
  targetRanges?: Record<number, string>,
  trafficSource: TrafficSource = "ads",
) => {
  const csv = buildMetricsCsv(
    values,
    exampleStats,
    targetRanges,
    trafficSource,
  );
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "growth-monster-funnel-metrics-tracking.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// Column-aware import: read the data + benchmark + metric columns by index
// (the selector passes the 0-indexed column number as a string). Returns both
// the metric values keyed by metric id and the parsed benchmark targets.
export const parseMetricsCsvWithColumns = (
  csvText: string,
  dataColumn: string, // column letter, header title, or 0-indexed number
  metricColumn: string,
  benchmarkColumn: string,
): {
  values: Record<number, string>;
  targets: Record<number, number>;
} | null => {
  const delim = detectDelimiter(csvText);
  const rows = parseCsvRows(csvText, delim);
  if (rows.length < 2) return null;

  const headerIdx = rows.findIndex((r) =>
    r.some((c) => /metric|kpi target|notes/i.test(c)),
  );
  const header = headerIdx >= 0 ? rows[headerIdx].map(normalizeHeader) : [];
  const exampleCol = header.length
    ? header.findIndex((h) => /example stat/.test(h))
    : -1;

  const resolveCol = (spec: string, fallbackRegex: RegExp): number => {
    const s = String(spec ?? "")
      .toLowerCase()
      .trim();
    if (s === "" || s === "auto") return -1;
    if (/^[a-z]$/.test(s)) return s.charCodeAt(0) - 97;
    if (/col(umn)?\s*([a-z])/i.test(s)) {
      const m = s.match(/col(umn)?\s*([a-z])/i);
      if (m && m[2]) return m[2].toLowerCase().charCodeAt(0) - 97;
    }
    if (/^\d+$/.test(s)) return parseInt(s, 10);
    if (header.length) {
      const idx = header.findIndex((h) =>
        h.includes(s.replace(/[^a-z0-9]/g, "")),
      );
      if (idx >= 0) return idx;
    }
    return header.length ? header.findIndex((h) => fallbackRegex.test(h)) : -1;
  };

  let dataCol = resolveCol(dataColumn, /^mtd$/);
  if (dataCol < 0)
    dataCol = header.length ? header.findIndex((h) => /^mtd$/.test(h)) : -1;
  if (dataCol < 0) dataCol = 9; // Column J default

  let metricCol = resolveCol(metricColumn, /metric/);
  if (metricCol < 0) metricCol = 2;

  let benchCol = resolveCol(benchmarkColumn, /kpi target/);
  if (benchCol < 0) benchCol = 3;

  const out: Record<number, string> = {};
  const targets: Record<number, number> = {};
  let found = false;

  for (const row of rows) {
    const idRaw = (row[1] || row[metricCol] || "").replace(/[^0-9]/g, "");
    const id = parseInt(idRaw, 10);
    if (!id || id < 1 || id > 50) continue;

    const val = (row[dataCol] || "").trim();
    if (val && /-?[0-9]/.test(val) && dataCol !== exampleCol) {
      out[id] = val;
      found = true;
    }
    const bench = (row[benchCol] || "").trim();
    if (bench) {
      const n = parseFloat(bench.replace(/[^0-9.\-]/g, ""));
      if (!isNaN(n)) targets[id] = n;
    }
  }

  return found ? { values: out, targets } : null;
};

// --- official Funnel Tracking spreadsheet structure (mirrors Google Sheet exactly) ---

export const OFFICIAL_FUNNEL_SPREADSHEET_CSV = `NOTES:,Note that this tracking sheet should be completed on a weekly basis so you can monitor performance. However some businesses have longer sales cycles (e.g. need several calls to close deals) so remember to also to look at monthly stats as well. #,Metric,KPI Target Range,Example Stats for ONE week,Week 1 (Mon-Sun),Week 2 (Mon-Sun),Week 3 (Mon-Sun),Week 4 (Mon-Sun),MTD
ADVERTISING,1,Ad Spend:,Pull Real data,$500,,,,
,2,CPM:,$30 - $60,$45,,,,
,3,CTR (All):,3% - 4%,3.50%,,,,
,4,"Cost per CTR (""CPC All"")",$1.50 - $3.00,$3.20,,,,
,5,Outbound CTR (Link Clicks):,1% - 1.5%,0.90%,,,,
,6,Cost per Outbound or Link Click,"Cold Traffic: $3 - $5; Retargeting: $20 - $40",$3.00,,,,
,7,Nº of Clicks:,Pull Real data,167,,,,
,8,Nº of Landing Page Views:,Pull Real data,160,,,,
,9,"Landing Page View %: [Nº Landing Page Views / Nº of Clicks]","Min: 80% | Max: 90%+",95.81%,,,,
FUNNNEL,10,Nº of Leads:,Pull Real data,24,,,,
,11,"Optin Rate: [Nº of Leads / Nº of Landing Page Views]","Min: 20% | Target: 40% | Amazing: 60%",15.00%,,,,
,12,Cost per Lead:,$5 - $20 max,$75,,,,
,13,"VSL Watch Rate: [Get this from your video provider software]","Min: 20% (startup) | Target: 60%",50%,,,,
,14,Nº of Calendar Page Views:,Pull Real data,10,,,,
,15,VSL Page -> Calendar Page Conversion Rate:,Target: 10%,41.67%,,,,
,16,Nº of Bookings:,Pull Real data,9,,,,
,17,"Booking Page completion rate: [Nº of Bookings / Nº of Calendar Page Views]",Target: 80%,90.00%,,,,
,18,Cost per Booked Call:,$150 - $200,$56,,,,
SALES,19,Nº of People who Showed-Up:,Pull Real data,2,,,,
,20,Show-Up Rate:,60%,22.22%,,,,
,21,Nº of Deals Closed,Pull Real data,1,,,,
,22,Close Rate (of people who showed-up),20% - 25%,50.00%,,,,
PROFITABILITY,23,Estimated Lifetime Value of Sales (Sales Closed in the Last Week),Add-in your number expressed in REVENUE,$20000,,,,
,24,"Return on Ad Spend [Est. Lifetime Value / Ad Spend]",Needs to be at least 2,40,,,,
,25,"Marketing Expenses [i.e. your monthly fee to your client expressed in one week]","Example: $4000 per month = $1000 per week",$1000,,,,
,26,"Return on Marketing Investment [#23 divided by: (#1 + #25)]",,1333.33%,,,,`;

export const downloadFunnelTemplate = () => {
  const blob = new Blob(["\uFEFF" + OFFICIAL_FUNNEL_SPREADSHEET_CSV], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "growth-monster-funnel-tracking-template.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
