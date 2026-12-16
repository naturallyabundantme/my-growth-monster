import React, { useState, useMemo, useEffect } from "react";
import {
  Download,
  RotateCcw,
  Eye,
  EyeOff,
  Lightbulb,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  METRIC_DEFS,
  ORGANIC_METRIC_DEFS,
  DEFAULT_METRIC_VALUES,
  computeDerivedMetrics,
  FunnelMetricDef,
  MetricSection,
  MetricFormat,
  TrafficSource,
  TRAFFIC_SOURCE_LABEL,
} from "./types";
import { downloadMetricsCsv, parseMetricsCsvWithColumns } from "./funnelCsv";
import {
  SOP_METRIC_GUIDANCE,
  evaluateMetricStatus,
  MetricPerformanceStatus,
} from "./sopLevers";

const DOWNSTREAM_SECTIONS: MetricSection[] = [
  "FUNNEL",
  "SALES",
  "PROFITABILITY",
];

const SECTION_LABEL: Record<MetricSection, string> = {
  ADVERTISING: "Paid Advertising",
  ORGANIC: "Organic Social",
  FUNNEL: "Funnel",
  SALES: "Sales",
  PROFITABILITY: "Profitability",
};

const SECTION_TONE: Record<MetricSection, string> = {
  ADVERTISING: "text-sky-400",
  ORGANIC: "text-pink-400",
  FUNNEL: "text-primary",
  SALES: "text-emerald-400",
  PROFITABILITY: "text-amber-400",
};

const TRAFFIC_SOURCES: TrafficSource[] = ["ads", "organic", "both"];

const formatValue = (
  raw: string,
  format: MetricFormat,
  computed: boolean,
): string => {
  if (!raw) return computed ? "—" : "";
  const n = parseFloat(raw);
  if (isNaN(n)) return raw;
  if (format === "currency") {
    return n >= 1000
      ? `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
      : `$${n.toFixed(2)}`;
  }
  if (format === "percent") return `${n.toFixed(2)}%`;
  return n.toLocaleString();
};

const STATUS_BADGE: Record<
  MetricPerformanceStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  BETTER: {
    label: "BETTER THAN BENCHMARK",
    badgeClass: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
    dotClass: "bg-emerald-400",
  },
  IN_BENCHMARK: {
    label: "IN BENCHMARK",
    badgeClass: "bg-amber-500/20 text-amber-400 border-amber-500/40",
    dotClass: "bg-amber-400",
  },
  BELOW: {
    label: "BELOW BENCHMARK",
    badgeClass: "bg-rose-500/20 text-rose-400 border-rose-500/40",
    dotClass: "bg-rose-400",
  },
};

interface MetricRowProps {
  def: FunnelMetricDef;
  value: string;
  onChange: (id: number, value: string) => void;
  targetRangeValue: string;
  onTargetRangeChange: (id: number, value: string) => void;
  isExpanded: boolean;
  onToggleExpand: (id: number) => void;
}

const MetricRow: React.FC<MetricRowProps> = ({
  def,
  value,
  onChange,
  targetRangeValue,
  onTargetRangeChange,
  isExpanded,
  onToggleExpand,
}) => {
  const numVal = parseFloat(value);
  const status = evaluateMetricStatus(def.id, numVal);
  const guidance = SOP_METRIC_GUIDANCE[def.id];
  const badgeInfo = status ? STATUS_BADGE[status] : null;

  return (
    <React.Fragment>
      <tr
        className={`hover:bg-muted/30 transition-colors group ${isExpanded ? "bg-muted/20" : ""}`}
      >
        <td className="py-2.5 px-3 align-top text-center w-12">
          <span className="text-[11px] font-mono font-bold text-muted-foreground">
            {def.id}
          </span>
        </td>

        <td className="py-2.5 px-3 align-top">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-foreground">
              {def.name}
            </span>
            {def.computed && (
              <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wide bg-primary/15 text-primary border border-primary/30">
                Auto
              </span>
            )}

            {badgeInfo && (
              <span
                className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold border uppercase tracking-wider flex items-center gap-1 ${badgeInfo.badgeClass}`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${badgeInfo.dotClass}`}
                />
                {badgeInfo.label}
              </span>
            )}
          </div>

          {def.formula && (
            <div className="text-[10px] text-muted-foreground/80 mt-0.5 font-mono">
              {def.formula}
            </div>
          )}

          {guidance && (
            <button
              onClick={() => onToggleExpand(def.id)}
              className="mt-1 text-[11px] font-bold text-primary hover:underline inline-flex items-center gap-1"
            >
              <Lightbulb className="w-3 h-3 text-amber-400" />
              {isExpanded ? "Hide SOP Levers" : "View SOP Levers"}
              {isExpanded ? (
                <ChevronUp className="w-3 h-3" />
              ) : (
                <ChevronDown className="w-3 h-3" />
              )}
            </button>
          )}
        </td>

        <td className="py-2.5 px-3 align-top max-w-[220px]">
          <Input
            type="text"
            value={targetRangeValue}
            onChange={(e) => onTargetRangeChange(def.id, e.target.value)}
            placeholder={def.targetRange}
            className="font-mono text-[11px] h-7 bg-background/60 border-transparent hover:border-border focus:border-primary px-2 text-muted-foreground"
          />
        </td>

        <td className="py-2.5 px-3 align-top text-center w-36">
          {def.computed ? (
            <span
              className={`font-mono text-sm font-bold ${
                status === "BETTER"
                  ? "text-emerald-400"
                  : status === "IN_BENCHMARK"
                    ? "text-amber-400"
                    : status === "BELOW"
                      ? "text-rose-400"
                      : "text-foreground/80"
              }`}
            >
              {formatValue(value, def.format, def.computed)}
            </span>
          ) : (
            <Input
              type="text"
              inputMode="decimal"
              value={value}
              onChange={(e) => onChange(def.id, e.target.value)}
              placeholder={def.format === "currency" ? "$" : ""}
              className={`font-mono text-sm h-8 w-28 text-center bg-background/60 border-transparent hover:border-border focus:border-primary px-1.5 ${
                status === "BETTER"
                  ? "text-emerald-400 border-emerald-500/40"
                  : status === "IN_BENCHMARK"
                    ? "text-amber-400 border-amber-500/40"
                    : status === "BELOW"
                      ? "text-rose-400 border-rose-500/40"
                      : ""
              }`}
            />
          )}
        </td>

        <td className="py-2.5 px-3 align-top text-center w-24">
          <span
            className={`font-mono text-xs ${
              status === "BETTER"
                ? "text-emerald-400 font-bold"
                : status === "IN_BENCHMARK"
                  ? "text-amber-400 font-bold"
                  : status === "BELOW"
                    ? "text-rose-400 font-bold"
                    : "text-foreground/70"
            }`}
          >
            {formatValue(value, def.format, def.computed) || "—"}
          </span>
        </td>
      </tr>

      {/* Expanded SOP Levers drawer */}
      {isExpanded && guidance && (
        <tr className="bg-primary/5 border-b border-primary/20">
          <td colSpan={5} className="p-4">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <h4 className="text-xs font-extrabold text-foreground uppercase tracking-wide">
                  Growth Monster SOP Levers for {def.name}
                </h4>
                <span className="text-[11px] font-mono text-muted-foreground ml-auto">
                  Target: {guidance.sopTargetLabel}
                </span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {guidance.summary}
              </p>

              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] font-bold text-primary uppercase tracking-wide">
                  Actionable Levers To Pull:
                </span>
                <ul className="space-y-1 pl-1 text-xs text-foreground/90">
                  {guidance.sopLevers.map((lever, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 leading-relaxed"
                    >
                      <span className="text-primary font-bold shrink-0">•</span>
                      <span>{lever}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {guidance.tools && (
                <div className="text-[11px] text-muted-foreground pt-1 font-mono">
                  <span className="font-bold text-foreground">
                    Recommended Tools:{" "}
                  </span>
                  {guidance.tools.join(", ")}
                </div>
              )}
            </div>
          </td>
        </tr>
      )}
    </React.Fragment>
  );
};

interface FunnelMetricsPanelProps {
  values: Record<number, string>;
  onValuesChange: (values: Record<number, string>) => void;
  trafficSource: TrafficSource;
  onTrafficSourceChange: (src: TrafficSource) => void;
}

export const FunnelMetricsPanel: React.FC<FunnelMetricsPanelProps> = ({
  values,
  onValuesChange,
  trafficSource,
  onTrafficSourceChange,
}) => {
  const [showFormulas, setShowFormulas] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const [targetRanges, setTargetRanges] = useState<Record<number, string>>(
    () => {
      try {
        const saved = localStorage.getItem("gm_funnel_target_ranges");
        return saved ? JSON.parse(saved) : {};
      } catch {
        return {};
      }
    },
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        "gm_funnel_target_ranges",
        JSON.stringify(targetRanges),
      );
    } catch {}
  }, [targetRanges]);

  const handleTargetRangeChange = (id: number, val: string) => {
    setTargetRanges((prev) => ({ ...prev, [id]: val }));
  };

  const handleToggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const setTrafficSource = (src: TrafficSource) => {
    onTrafficSourceChange(src);
    try {
      localStorage.setItem("gm_funnel_traffic_source", src);
    } catch {}
  };

  const computed = useMemo(
    () => computeDerivedMetrics(values, trafficSource),
    [values, trafficSource],
  );
  const exampleStats = useMemo(() => ({ ...DEFAULT_METRIC_VALUES }), []);

  const visibleSections: {
    section: MetricSection;
    metrics: FunnelMetricDef[];
  }[] = [];
  if (trafficSource === "ads" || trafficSource === "both") {
    visibleSections.push({
      section: "ADVERTISING",
      metrics: METRIC_DEFS.filter((m) => m.section === "ADVERTISING"),
    });
  }
  if (trafficSource === "organic" || trafficSource === "both") {
    visibleSections.push({ section: "ORGANIC", metrics: ORGANIC_METRIC_DEFS });
  }
  DOWNSTREAM_SECTIONS.forEach((section) =>
    visibleSections.push({
      section,
      metrics: METRIC_DEFS.filter((m) => m.section === section),
    }),
  );

  const visibleCount = visibleSections.reduce(
    (n, s) => n + s.metrics.length,
    0,
  );

  const handleChange = (id: number, val: string) => {
    onValuesChange({ ...values, [id]: val });
  };

  const handleExport = () => {
    downloadMetricsCsv(computed, exampleStats, targetRanges, trafficSource);
    toast.success(
      `Funnel metrics CSV exported — ${visibleCount} ${trafficSource === "ads" ? "paid" : trafficSource === "organic" ? "organic" : "combined"} metrics included!`,
    );
  };

  const handleReset = () => {
    onValuesChange({ ...DEFAULT_METRIC_VALUES });
    setTargetRanges({});
    try {
      localStorage.removeItem("gm_funnel_target_ranges");
    } catch {}
    toast.info("Metrics reset to template values.");
  };

  const handleImport = async (file: File) => {
    if (!file.name.toLowerCase().endsWith(".csv")) {
      toast.error("Please upload a .csv file.");
      return;
    }
    try {
      const text = await file.text();
      const parsed = parseMetricsCsvWithColumns(
        text,
        "MTD",
        "Metric",
        "KPI Target Range",
      );
      if (!parsed) {
        toast.error("No metric values found in that CSV.");
        return;
      }
      const blank: Record<number, string> = {};
      [...METRIC_DEFS, ...ORGANIC_METRIC_DEFS].forEach((m) => {
        blank[m.id] = "";
      });
      onValuesChange({ ...blank, ...parsed.values });
      toast.success(
        `Imported ${Object.keys(parsed.values).length} metric values from your Funnel Tracking Sheet (MTD / Column J).`,
      );
    } catch {
      toast.error("Couldn't read that CSV.");
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-card shadow-lg overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5 border-b border-border bg-secondary/30">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
              Full Funnel Tracking Sheet
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/15 text-primary border border-primary/30">
              {visibleCount} metrics
            </span>
          </div>

          <div className="inline-flex items-center rounded-lg border border-border bg-background p-1 shadow-sm">
            {TRAFFIC_SOURCES.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setTrafficSource(src)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                  trafficSource === src
                    ? "bg-primary text-primary-foreground shadow"
                    : "text-foreground/70 hover:text-foreground hover:bg-muted/60"
                }`}
              >
                {TRAFFIC_SOURCE_LABEL[src]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="cursor-pointer">
            <input
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleImport(file);
                e.target.value = "";
              }}
            />
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border transition-colors">
              Import CSV
            </span>
          </label>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="gap-1.5 text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowFormulas((v) => !v)}
            className="gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            {showFormulas ? (
              <EyeOff className="w-3.5 h-3.5" />
            ) : (
              <Eye className="w-3.5 h-3.5" />
            )}
            Formulas
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse min-w-[760px]">
          <thead>
            <tr className="bg-secondary/60 text-muted-foreground font-semibold uppercase tracking-wider text-[10px] border-b border-border">
              <th className="py-3 px-3 w-12 text-center">#</th>
              <th className="py-3 px-3">Metric &amp; Benchmark Status</th>
              <th className="py-3 px-3">KPI Target Range</th>
              <th className="py-3 px-3 w-36 text-center">Value</th>
              <th className="py-3 px-3 w-24 text-center">Display</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {visibleSections.map((s) => (
              <React.Fragment key={s.section}>
                <tr>
                  <td
                    colSpan={5}
                    className={`py-2 px-3 bg-secondary/20 text-[11px] font-extrabold uppercase tracking-wider ${SECTION_TONE[s.section]} border-y border-border/40`}
                  >
                    {SECTION_LABEL[s.section]}
                  </td>
                </tr>
                {s.metrics.map((def) => (
                  <MetricRow
                    key={def.id}
                    def={def}
                    value={computed[def.id] ?? ""}
                    onChange={handleChange}
                    targetRangeValue={targetRanges[def.id] ?? def.targetRange}
                    onTargetRangeChange={handleTargetRangeChange}
                    isExpanded={expandedId === def.id}
                    onToggleExpand={handleToggleExpand}
                  />
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-3 text-[11px] text-muted-foreground border-t border-border bg-secondary/20">
        <span className="inline-flex items-center gap-3 font-semibold flex-wrap">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-emerald-400">Green</span>: Better than
            benchmark
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-amber-400">Yellow</span>: In benchmark range
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            <span className="text-rose-400">Red</span>: Below benchmark (outside
            threshold)
          </span>
        </span>
      </div>
    </div>
  );
};
