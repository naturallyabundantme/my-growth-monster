import React, { useState, useMemo } from "react";
import {
  TrendingUp,
  DollarSign,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle2,
  AlertOctagon,
  Lightbulb,
} from "lucide-react";
import { computeRoiPriorities, RoiPriority } from "./roi";
import { TrafficSource } from "./types";

interface RoiPanelProps {
  values: Record<number, string>;
  targets: Record<number, number>;
  trafficSource: TrafficSource;
}

const fmtMoney = (n: number) =>
  n >= 1000
    ? `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
    : `$${n.toFixed(0)}`;

const fmtPct = (n: number) => `${Number(n.toFixed(2))}%`;

const fmtValue = (p: RoiPriority) =>
  p.format === "currency" ? fmtMoney(p.current) : fmtPct(p.current);

const fmtTarget = (p: RoiPriority) =>
  p.format === "currency" ? fmtMoney(p.target) : fmtPct(p.target);

export const RoiPanel: React.FC<RoiPanelProps> = ({
  values,
  targets,
  trafficSource,
}) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const priorities = useMemo(
    () => computeRoiPriorities(values, targets, trafficSource),
    [values, targets, trafficSource],
  );

  const outOfBench = priorities.filter((p) => !p.withinBenchmark);
  const totalImpact = outOfBench.reduce((s, p) => s + p.profitImpact, 0);
  const totalExtraDeals = outOfBench.reduce(
    (s, p) => s + (p.downstreamDeals ?? 0),
    0,
  );
  const totalSaved = outOfBench.reduce((s, p) => s + (p.costSaved ?? 0), 0);

  if (outOfBench.length === 0) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 sm:p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <h2 className="text-base font-extrabold font-display text-foreground">
            SOP Priority Analysis — All Levers In Benchmark
          </h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Every funnel metric is meeting or beating your Growth Monster KPI
          benchmarks. Enter or update your Ad Spend, LTV, and Closed Deals in
          the sheet below to recalculate live.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-primary/30 bg-card p-5 sm:p-6 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="text-base font-extrabold font-display text-foreground">
            SOP Priority Rankings — Fix The Highest ROI Levers First
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold">
            +{fmtMoney(totalImpact)} profit potential
          </span>
          {totalExtraDeals > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-primary/15 text-primary border border-primary/30 font-bold">
              +{totalExtraDeals} deals
            </span>
          )}
          {totalSaved > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30 font-bold">
              {fmtMoney(totalSaved)} spend recovered
            </span>
          )}
        </div>
      </div>

      <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
        Ranked strictly by profitability impact based on our Growth Monster SOP
        system. Click any metric below to reveal the exact SOP levers to pull to
        fix it.
      </p>

      <ol className="space-y-3">
        {outOfBench.map((p, i) => {
          const isExpanded = expandedId === p.id;
          return (
            <li
              key={p.id}
              className={`rounded-xl border transition-all ${
                isExpanded
                  ? "border-primary/50 bg-primary/5 shadow-md"
                  : "border-border bg-background/40 hover:border-border/80"
              }`}
            >
              <div
                onClick={() => setExpandedId(isExpanded ? null : p.id)}
                className="flex items-start gap-3 p-3.5 cursor-pointer select-none"
              >
                <div className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-rose-500/15 border border-rose-500/30 text-sm font-black text-rose-400">
                  {i + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-foreground">
                      {p.metricName}
                    </span>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">
                      {p.section}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold border bg-rose-500/20 text-rose-400 border-rose-500/40">
                      BELOW BENCHMARK
                    </span>
                  </div>

                  <div className="text-[11px] font-mono text-muted-foreground mt-1 flex items-center gap-1.5 flex-wrap">
                    <span className="text-rose-400 font-bold">
                      {fmtValue(p)} now
                    </span>
                    <ArrowRight className="w-3 h-3 text-muted-foreground" />
                    <span className="text-emerald-400 font-bold">
                      {fmtTarget(p)} target
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed line-clamp-2">
                    {p.fixAction}
                  </p>
                </div>

                <div className="shrink-0 text-right flex flex-col items-end gap-1">
                  <div className="text-sm font-black text-emerald-400">
                    +{fmtMoney(p.profitImpact)}
                  </div>
                  {p.downstreamDeals ? (
                    <div className="text-[10px] text-muted-foreground font-mono">
                      +{p.downstreamDeals} deals
                    </div>
                  ) : p.costSaved ? (
                    <div className="text-[10px] text-muted-foreground font-mono">
                      {fmtMoney(p.costSaved)} saved
                    </div>
                  ) : null}

                  <button className="mt-1 text-xs text-primary font-bold inline-flex items-center gap-1 hover:underline">
                    {isExpanded ? (
                      <>
                        Hide Levers <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        SOP Levers <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Expanded SOP Levers section */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-1 border-t border-border/60 bg-card/80 rounded-b-xl space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-primary uppercase tracking-wide pt-2">
                    <Lightbulb className="w-4 h-4 text-amber-400" />
                    Exact Levers To Pull (Growth Monster SOP)
                  </div>

                  <ul className="space-y-1.5 pl-1 text-xs text-foreground/90">
                    {p.sopLevers.map((lever, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 leading-relaxed"
                      >
                        <span className="text-primary font-bold shrink-0">
                          •
                        </span>
                        <span>{lever}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground border-t border-border pt-3">
        <DollarSign className="w-3.5 h-3.5 text-primary" />
        <span>
          Prioritised by dollar profitability impact (additional closed deals ×
          LTV or spend saved). Click any row to reveal the exact SOP levers to
          pull.
        </span>
      </div>
    </div>
  );
};
