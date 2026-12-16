import React, { useRef, useState, useMemo } from "react";
import {
  UploadCloud,
  Download,
  FileSpreadsheet,
  CheckCircle2,
  ChevronDown,
  ListChecks,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  parseFunnelCsv,
  parseMetricsCsvWithColumns,
  downloadFunnelTemplate,
} from "./funnelCsv";
import type { FunnelStage, FunnelBenchmarks } from "./types";

const EXPORT_STEPS = [
  "Use the official Growth Monster Funnel Tracking Spreadsheet (or click 'CSV Template' above to download a copy).",
  "Fill out your numbers under Week 1, Week 2, Week 3, Week 4, or MTD.",
  "Key metrics tracked: Ad Spend, Landing Page Views (#8), Leads (#10), Bookings (#16), Showed-Up (#19), and Deals Closed (#21).",
  "Save or export as .csv, then drop it into the upload box above.",
  "Pick your Metric, Data, and Benchmark columns below so we read the right values from your sheet.",
  "We'll auto-extract your funnel numbers, classify each stage into Healthy / Watch / Bottleneck / Critical, and rank your next-step priorities by ROI.",
];

// Build a short column-letter label (A, B, …, AA) from a 0-indexed column.
const colLabel = (i: number): string => {
  let s = "";
  let n = i;
  while (true) {
    s = String.fromCharCode(65 + (n % 26)) + s;
    n = Math.floor(n / 26) - 1;
    if (n < 0) break;
  }
  return s;
};

interface FunnelCsvUploadProps {
  onImport: (stages: FunnelStage[]) => void;
  onMetricsImport: (
    values: Record<number, string>,
    targets?: Record<number, number>,
  ) => void;
  benchmarks: FunnelBenchmarks;
}

export const FunnelCsvUpload: React.FC<FunnelCsvUploadProps> = ({
  onImport,
  onMetricsImport,
  benchmarks,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [lastFile, setLastFile] = useState<string | null>(null);
  const [targetCol, setTargetColumn] = useState<string>("MTD");
  const [metricCol, setMetricCol] = useState<string>("Metric");
  const [benchmarkCol, setBenchmarkCol] = useState<string>("KPI Target Range");
  const [headers, setHeaders] = useState<string[] | null>(null);

  const headerOptions = useMemo(() => {
    if (!headers) return null;
    return headers.map((h, i) => ({ label: h || colLabel(i), value: i }));
  }, [headers]);

  const handleFile = async (file: File) => {
    const isCsv =
      file.name.toLowerCase().endsWith(".csv") || file.type === "text/csv";
    if (!isCsv) {
      toast.error("Please upload a .csv file.");
      return;
    }
    try {
      const text = await file.text();
      // Capture headers for the column selectors.
      const firstLine = text.split(/\r?\n/, 1)[0] || "";
      setHeaders(
        firstLine
          .split(
            firstLine.includes(";") && !firstLine.includes(",") ? ";" : ",",
          )
          .map((h) => h.replace(/^"|"$/g, "").trim()),
      );

      const stages = parseFunnelCsv(text, benchmarks, targetCol);
      if (stages.length === 0) {
        toast.error(
          `No funnel stages found in column "${targetCol}". Check that your CSV contains metrics in this column.`,
        );
        return;
      }
      const metrics = parseMetricsCsvWithColumns(
        text,
        targetCol,
        metricCol,
        benchmarkCol,
      );
      if (metrics && Object.keys(metrics.values).length > 0) {
        onMetricsImport(metrics.values, metrics.targets);
      }
      setLastFile(file.name);
      onImport(stages);
      toast.success(
        `Imported ${stages.length} funnel stages + ${metrics ? Object.keys(metrics.values).length : 0} metrics from column "${targetCol}".`,
      );
    } catch {
      toast.error(
        "Couldn't read that CSV. Try the downloadable template format.",
      );
    }
  };

  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  };

  // Column letters A through L (0-indexed 0-11)
  const COL_OPTIONS = Array.from({ length: 12 }, (_, i) => ({
    letter: colLabel(i),
    header: headers?.[i] ?? "",
  }));

  const Select = ({
    label,
    value,
    onChange,
  }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
  }) => {
    // Normalise the current value to a 0-indexed number string so the
    // A-L option list always has a matching selected option.
    const normalizeValue = (v: string): string => {
      const s = String(v ?? "")
        .toLowerCase()
        .trim();
      if (/^[a-l]$/.test(s)) return String(s.charCodeAt(0) - 97);
      if (/col(umn)?\s*([a-l])/i.test(s)) {
        const m = s.match(/col(umn)?\s*([a-l])/i);
        if (m && m[2]) return String(m[2].toLowerCase().charCodeAt(0) - 97);
      }
      if (/^\d+$/.test(s)) {
        const n = parseInt(s, 10);
        if (n >= 0 && n <= 11) return String(n);
      }
      // Named columns (MTD, Week 1..) map to their default index
      if (/mtd/.test(s)) return "9";
      if (/week 1/.test(s)) return "5";
      if (/week 2/.test(s)) return "6";
      if (/week 3/.test(s)) return "7";
      if (/week 4/.test(s)) return "8";
      if (/metric/.test(s)) return "2";
      if (/kpi target/.test(s)) return "3";
      return "9";
    };
    const selected = normalizeValue(value);
    return (
      <div className="flex items-center gap-1.5 bg-background border border-border px-2.5 py-1 rounded-lg">
        <span className="text-[11px] font-bold text-muted-foreground whitespace-nowrap">
          {label}:
        </span>
        <select
          value={selected}
          onChange={(e) => onChange(e.target.value)}
          className="bg-transparent text-xs font-extrabold text-primary focus:outline-none cursor-pointer max-w-[160px] truncate"
        >
          {COL_OPTIONS.map((o, i) => (
            <option
              key={o.letter}
              value={String(i)}
              className="bg-card text-foreground"
            >
              {o.letter}
              {o.header ? ` · ${o.header}` : ""}
            </option>
          ))}
        </select>
      </div>
    );
  };

  return (
    <div className="rounded-2xl border border-dashed border-primary/30 bg-card/60 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <UploadCloud className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-foreground font-display">
              Upload your funnel performance CSV
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5 max-w-md leading-relaxed">
              Drop your Google Sheet / Excel CSV export and we'll auto-classify
              every stage into{" "}
              <span className="text-emerald-400 font-bold">HEALTHY</span>,{" "}
              <span className="text-amber-400 font-bold">WATCH</span>,{" "}
              <span className="text-orange-400 font-bold">BOTTLENECK</span>, or{" "}
              <span className="text-rose-400 font-bold">CRITICAL</span>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            label="Metric Col"
            value={String(metricCol)}
            onChange={(v) => setMetricCol(v)}
          />
          <Select
            label="Data Col"
            value={String(targetCol)}
            onChange={(v) => setTargetColumn(v)}
          />
          <Select
            label="Bench Col"
            value={String(benchmarkCol)}
            onChange={(v) => setBenchmarkCol(v)}
          />

          <Button
            variant="outline"
            size="sm"
            onClick={downloadFunnelTemplate}
            className="gap-1.5 text-xs font-bold shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            CSV Template
          </Button>
        </div>
      </div>

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`mt-4 rounded-xl border-2 border-dashed transition-colors cursor-pointer text-center py-6 px-4 ${
          dragOver
            ? "border-primary bg-primary/10"
            : "border-border hover:border-primary/50 hover:bg-muted/20"
        }`}
      >
        {lastFile ? (
          <div className="flex flex-col items-center gap-1.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-bold text-foreground">
              {lastFile}
            </span>
            <span className="text-[11px] text-muted-foreground">
              Click to upload another
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1.5">
            <FileSpreadsheet className="w-5 h-5 text-muted-foreground/60" />
            <span className="text-xs font-semibold text-foreground">
              Drag & drop your CSV here, or click to browse
            </span>
            <span className="text-[11px] text-muted-foreground">
              Supports the official Funnel Tracking Sheet (Advertising, Funnel,
              Sales, Profitability)
            </span>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
          e.target.value = "";
        }}
      />

      <details className="mt-4 group">
        <summary className="cursor-pointer flex items-center gap-2 text-xs font-bold text-primary/80 hover:text-primary transition-colors select-none">
          <ListChecks className="w-3.5 h-3.5" />
          How to export your funnel data
          <ChevronDown className="w-3.5 h-3.5 ml-auto group-open:rotate-180 transition-transform" />
        </summary>
        <ol className="mt-3 ml-1 space-y-2 list-decimal list-inside text-xs text-muted-foreground leading-relaxed">
          {EXPORT_STEPS.map((step, i) => (
            <li key={i} className="pl-1">
              <span className="font-medium text-foreground/90">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[11px] text-muted-foreground/70">
          Not sure of the exact shape? Click{" "}
          <span className="font-bold text-primary">CSV Template</span> above to
          download an example export.
        </p>
      </details>
    </div>
  );
};
