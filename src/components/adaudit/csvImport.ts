import { AdSetAuditItem, AdStatus, KpiBenchmarks } from "./types";

type WindowKey = "yesterday" | "3day" | "7day";
type BaseMetric =
  | "cpc"
  | "cpl"
  | "roas"
  | "spend"
  | "budget"
  | "calls"
  | "leads"
  | "adSetName"
  | "campaign"
  | "creative";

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

const detectWindow = (h: string): WindowKey => {
  if (/yesterday|1 day|24 hour|1day/.test(h)) return "yesterday";
  if (/7\s*day|7day|last 7|7days|seven day/.test(h)) return "7day";
  if (/3\s*day|3day|last 3|3days|three day/.test(h)) return "3day";
  return "yesterday";
};

const detectBaseMetric = (h: string): BaseMetric | null => {
  if (/roas|return on ad|purchase roas|website purchase roas/.test(h))
    return "roas";
  if (
    /cost per call|cost per appointment|cost per booking|cost per phone|cpc|cost per click|cost per link click/.test(
      h,
    )
  )
    return "cpc";
  if (
    /cost per lead|cpl|cost per result|cost per signup|cost per conversion|cost per acquisition|cpa/.test(
      h,
    )
  )
    return "cpl";
  if (/spend|spent|amount spent/.test(h)) return "spend";
  if (/budget|daily budget|lifetime budget/.test(h)) return "budget";
  if (/campaign/.test(h)) return "campaign";
  if (/ad set|adset|ad-set/.test(h)) return "adSetName";
  if (
    /calls|phone call|booked call|tracked calls|call count|number of calls/.test(
      h,
    )
  )
    return "calls";
  if (
    /leads|number of leads|lead count|results|number of results|on facebook leads/.test(
      h,
    )
  )
    return "leads";
  if (/ad name|creative|hook|headline|ad copy|ad title|^ad$/.test(h))
    return "creative";
  return null;
};

// --- shared recommendation logic (used by import + live table) ---

export const recommendAdStatus = (
  ad: Pick<
    AdSetAuditItem,
    | "cpcYesterday"
    | "cpc3Day"
    | "cpc7Day"
    | "cplYesterday"
    | "cpl3Day"
    | "cpl7Day"
    | "roasYesterday"
    | "roas3Day"
    | "roas7Day"
    | "trackedCalls"
  >,
  kpis: KpiBenchmarks,
): AdStatus => {
  const cpc = ad.cpc3Day || ad.cpcYesterday || ad.cpc7Day;
  const cpl = ad.cpl3Day || ad.cplYesterday || ad.cpl7Day;
  const roas = ad.roas3Day || ad.roasYesterday || ad.roas7Day;

  if (
    cpc > 0 &&
    cpc > kpis.targetCostPerCall * 1.5 &&
    (roas < 1.0 || ad.trackedCalls === 0)
  ) {
    return "KILL";
  }
  if (
    cpc <= kpis.targetCostPerCall &&
    cpl <= kpis.targetCostPerLead &&
    roas >= kpis.targetRoas
  ) {
    return "KEEP";
  }
  return "MONITOR";
};

// --- main import: parse an Ads Manager / call tracking CSV into classified ad sets ---

export const parseCampaignCsv = (
  csvText: string,
  kpis: KpiBenchmarks,
): AdSetAuditItem[] => {
  const delim = detectDelimiter(csvText);
  const rows = parseCsvRows(csvText, delim);
  if (rows.length < 2) return [];

  const headerCells = rows[0];
  const dataRows = rows
    .slice(1)
    .filter((r) => Array.isArray(r) && r.some((c) => (c || "").trim() !== ""));
  if (dataRows.length === 0) return [];

  const colMeta = headerCells.map((h) => {
    const n = normalizeHeader(h);
    return { base: detectBaseMetric(n), window: detectWindow(n) };
  });

  const firstIdx = (base: BaseMetric, window?: WindowKey): number =>
    colMeta.findIndex(
      (c) => c.base === base && (window ? c.window === window : true),
    );

  const metricCol = (base: "cpc" | "cpl" | "roas", window: WindowKey): number =>
    firstIdx(base, window);

  const cols = {
    cpcY: metricCol("cpc", "yesterday"),
    cpc3: metricCol("cpc", "3day"),
    cpc7: metricCol("cpc", "7day"),
    cplY: metricCol("cpl", "yesterday"),
    cpl3: metricCol("cpl", "3day"),
    cpl7: metricCol("cpl", "7day"),
    roasY: metricCol("roas", "yesterday"),
    roas3: metricCol("roas", "3day"),
    roas7: metricCol("roas", "7day"),
  };

  const adSetNameIdx = firstIdx("adSetName");
  const campaignIdx = firstIdx("campaign");
  const creativeIdx = firstIdx("creative");
  const budgetIdx = firstIdx("budget");
  const spendIdx = firstIdx("spend");
  const callsIdx = firstIdx("calls");
  const leadsIdx = firstIdx("leads");

  const getText = (idx: number, row: string[], fallback: string): string => {
    if (idx < 0) return fallback;
    const v = (row[idx] || "").trim();
    return v || fallback;
  };

  const stamp = Date.now();
  const items: AdSetAuditItem[] = dataRows.map((row, idx) => {
    const g = (i: number) => (i >= 0 ? parseNum(row[i]) : 0);
    const item: AdSetAuditItem = {
      id: `csv-${stamp}-${idx}`,
      adSetName: getText(adSetNameIdx, row, `Imported Ad Set ${idx + 1}`),
      campaignName: getText(campaignIdx, row, "Imported Campaign"),
      creativeHook: getText(creativeIdx, row, ""),
      spendYesterday: g(spendIdx),
      currentBudget: g(budgetIdx),
      cpcYesterday: g(cols.cpcY),
      cplYesterday: g(cols.cplY),
      roasYesterday: g(cols.roasY),
      cpc3Day: g(cols.cpc3),
      cpl3Day: g(cols.cpl3),
      roas3Day: g(cols.roas3),
      cpc7Day: g(cols.cpc7),
      cpl7Day: g(cols.cpl7),
      roas7Day: g(cols.roas7),
      trackedCalls: g(callsIdx),
      fbLeads: g(leadsIdx),
      status: "MONITOR",
      notes: "Imported from CSV — auto-classified by your target KPIs.",
      actionTaken: "",
    };
    item.status = recommendAdStatus(item, kpis);
    return item;
  });

  return items;
};

// --- shared CSV structure: single source of truth for template + export ---

const csvCell = (v: string | number): string => {
  const s = String(v);
  if (s !== "" && /^[0-9.\-]+$/.test(s)) return s;
  return `"${s.replace(/"/g, '""')}"`;
};

export const AUDIT_CSV_HEADERS: string[] = [
  "Ad Set Name",
  "Campaign Name",
  "Creative Hook",
  "Status",
  "Current Budget",
  "Spend Yesterday",
  "CPC Yesterday",
  "CPL Yesterday",
  "ROAS Yesterday",
  "CPC 3-Day",
  "CPL 3-Day",
  "ROAS 3-Day",
  "CPC 7-Day",
  "CPL 7-Day",
  "ROAS 7-Day",
  "Tracked Calls",
  "FB Leads",
  "Action Taken",
  "Notes",
];

export const adSetToCsvRow = (a: AdSetAuditItem): (string | number)[] => [
  a.adSetName,
  a.campaignName,
  a.creativeHook,
  a.status,
  a.currentBudget,
  a.spendYesterday,
  a.cpcYesterday,
  a.cplYesterday,
  a.roasYesterday,
  a.cpc3Day,
  a.cpl3Day,
  a.roas3Day,
  a.cpc7Day,
  a.cpl7Day,
  a.roas7Day,
  a.trackedCalls,
  a.fbLeads,
  a.actionTaken,
  a.notes,
];

export const buildAuditCsv = (items: AdSetAuditItem[]): string =>
  [AUDIT_CSV_HEADERS, ...items.map(adSetToCsvRow)]
    .map((r) => r.map(csvCell).join(","))
    .join("\n");

// --- downloadable Meta Ads export template matching Meta's native CSV structure ---

export const META_CSV_TEMPLATE_HEADERS: string[] = [
  "Campaign Name",
  "Ad Set Name",
  "Ad Name",
  "Delivery Status",
  "Delivery Level",
  "Reach",
  "Impressions",
  "Frequency",
  "Attribution Setting",
  "Results",
  "Result Type",
  "Cost per Result",
  "Budget",
  "Budget Type",
  "Amount Spent",
  "Purchases ROAS (Return on Ad Spend)",
  "Leads",
  "Cost per Lead",
  "Link Clicks",
  "CPC (Cost per Link Click)",
  "CTR (Link Click-Through Rate)",
  "Clicks (All)",
  "CPC (All)",
  "CTR (All)",
  "Reporting Starts",
  "Reporting Ends",
];

const META_TEMPLATE_EXAMPLE_ROWS: (string | number)[][] = [
  [
    "TOF | Dynamic CBO - Scaling",
    "Angle A - Scale (Broad VSL)",
    "Hook 1 - Are you still relying on organic referrals?",
    "active",
    "adset",
    "18450",
    "24200",
    "1.31",
    "7-day click or 1-day view",
    "42",
    "Leads",
    "15.20",
    "250.00",
    "Daily",
    "638.40",
    "2.65",
    "42",
    "15.20",
    "412",
    "1.55",
    "1.70%",
    "548",
    "1.16",
    "2.26%",
    "2026-05-01",
    "2026-05-07",
  ],
  [
    "TOF | Dynamic CBO - Scaling",
    "Angle B - Founder Story (Static)",
    "Hook 2 - How we hit 100k/mo with zero cold outreach",
    "active",
    "adset",
    "9200",
    "12800",
    "1.39",
    "7-day click or 1-day view",
    "16",
    "Leads",
    "19.10",
    "100.00",
    "Daily",
    "305.60",
    "1.90",
    "16",
    "19.10",
    "188",
    "1.63",
    "1.47%",
    "246",
    "1.24",
    "1.92%",
    "2026-05-01",
    "2026-05-07",
  ],
  [
    "TOF | Dynamic CBO - Scaling",
    "Angle C - Cold Call Comparison (Shorts)",
    "Hook 3 - Cold DMs are dead in 2026",
    "active",
    "adset",
    "12100",
    "15400",
    "1.27",
    "7-day click or 1-day view",
    "11",
    "Leads",
    "39.50",
    "0.00",
    "Daily",
    "434.50",
    "0.72",
    "11",
    "39.50",
    "142",
    "3.06",
    "0.92%",
    "180",
    "2.41",
    "1.17%",
    "2026-05-01",
    "2026-05-07",
  ],
  [
    "Test Sandbox | ABO",
    "Angle D - New Creative Test (Hook 4)",
    "Hook 4 - The 3 systems every founder needs",
    "active",
    "adset",
    "4100",
    "5200",
    "1.27",
    "7-day click or 1-day view",
    "14",
    "Leads",
    "13.00",
    "50.00",
    "Daily",
    "182.00",
    "2.90",
    "14",
    "13.00",
    "124",
    "1.47",
    "2.38%",
    "160",
    "1.14",
    "3.08%",
    "2026-05-01",
    "2026-05-07",
  ],
];

export const downloadCsvTemplate = () => {
  const csv = [
    META_CSV_TEMPLATE_HEADERS.map(csvCell).join(","),
    ...META_TEMPLATE_EXAMPLE_ROWS.map((r) => r.map(csvCell).join(",")),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "meta-ads-performance-export-template.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
