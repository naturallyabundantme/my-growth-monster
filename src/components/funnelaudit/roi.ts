import {
  MetricFormat,
  MetricSection,
  TrafficSource,
  METRIC_DEFS,
  ORGANIC_METRIC_DEFS,
} from "./types";
import { SOP_METRIC_GUIDANCE, evaluateMetricStatus } from "./sopLevers";

// --- ROI priority analysis ---
// Leverages Growth Monster SOP "The Levers To Pull For Each Metric"
// (https://docs.google.com/document/d/1TVyTF8-AF8ajsbOjfk8KxgWqfA3GLspLmkCYAkSyHPM/edit?usp=sharing)
// Models the funnel as multiplicative: conversion-rate levers brought up to benchmark
// grow downstream closed deals by (target/current - 1).
// Cost levers above benchmark saved by volume × (current - target).
// Ranked strictly by dollar profitability impact on the business.

export interface RoiPriority {
  id: number;
  metricName: string;
  section: MetricSection;
  format: MetricFormat;
  current: number;
  target: number;
  withinBenchmark: boolean;
  statusColor: "GREEN" | "YELLOW" | "RED";
  profitImpact: number; // $ additional profit if fixed to benchmark
  leverType: "conversion" | "cost";
  downstreamDeals?: number; // extra closed deals from fixing a conversion lever
  costSaved?: number; // $ saved from fixing a cost lever
  fixAction: string;
  sopLevers: string[];
}

interface ConversionLever {
  id: number;
  name: string;
  section: MetricSection;
}

interface CostLever {
  id: number;
  name: string;
  section: MetricSection;
  volumeId: number; // metric id whose count the cost applies to
}

const CONVERSION_LEVERS: ConversionLever[] = [
  { id: 9, name: "Landing Page View %", section: "ADVERTISING" },
  { id: 11, name: "Optin Rate", section: "FUNNEL" },
  { id: 13, name: "VSL Watch Rate", section: "FUNNEL" },
  { id: 15, name: "VSL → Calendar Conversion", section: "FUNNEL" },
  { id: 17, name: "Booking Completion Rate", section: "FUNNEL" },
  { id: 20, name: "Show-Up Rate", section: "SALES" },
  { id: 22, name: "Close Rate", section: "SALES" },
  { id: 24, name: "Return on Ad Spend (ROAS)", section: "PROFITABILITY" },
];

const COST_LEVERS: CostLever[] = [
  {
    id: 2,
    name: "CPM",
    section: "ADVERTISING",
    volumeId: 7,
  },
  {
    id: 4,
    name: "Cost per CTR (CPC All)",
    section: "ADVERTISING",
    volumeId: 7,
  },
  {
    id: 6,
    name: "Cost per Link Click",
    section: "ADVERTISING",
    volumeId: 7,
  },
  {
    id: 12,
    name: "Cost per Lead",
    section: "FUNNEL",
    volumeId: 10,
  },
  {
    id: 18,
    name: "Cost per Booked Call",
    section: "FUNNEL",
    volumeId: 16,
  },
];

const num = (values: Record<number, string>, id: number): number => {
  const raw = values[id] || "";
  const n = parseFloat(String(raw).replace(/[^0-9.\-]/g, ""));
  return isNaN(n) ? 0 : n;
};

// Compute the ROI-ordered priorities for metrics outside their benchmark,
// pulling exact recommendations and levers from the Growth Monster SOP.
export const computeRoiPriorities = (
  values: Record<number, string>,
  targets: Record<number, number>,
  trafficSource: TrafficSource = "ads",
): RoiPriority[] => {
  const closed = num(values, 21);
  const ltv = num(values, 23);

  const allDefs = [...METRIC_DEFS, ...ORGANIC_METRIC_DEFS];
  const formatFor = (id: number): MetricFormat =>
    allDefs.find((m) => m.id === id)?.format ?? "number";

  const out: RoiPriority[] = [];

  for (const lever of CONVERSION_LEVERS) {
    const current = num(values, lever.id);
    const target = targets[lever.id] ?? DEFAULT_LEVER_TARGETS[lever.id] ?? 0;
    if (current <= 0 || target <= 0) continue;

    const statusEval = evaluateMetricStatus(lever.id, current, target);
    const within = statusEval === "BETTER" || statusEval === "IN_BENCHMARK";
    const statusColor =
      statusEval === "BETTER"
        ? "GREEN"
        : statusEval === "IN_BENCHMARK"
          ? "YELLOW"
          : "RED";

    const factor = target / current - 1; // >0 when below target
    const extraDeals = factor > 0 ? closed * factor : 0;
    const profitImpact = extraDeals * ltv;

    const guidance = SOP_METRIC_GUIDANCE[lever.id];
    const fixAction =
      guidance?.summary || "Apply SOP levers to lift performance.";
    const sopLevers = guidance?.sopLevers || [];

    out.push({
      id: lever.id,
      metricName: lever.name,
      section: lever.section,
      format: formatFor(lever.id),
      current,
      target,
      withinBenchmark: within,
      statusColor,
      profitImpact,
      leverType: "conversion",
      downstreamDeals: Math.round(extraDeals),
      fixAction,
      sopLevers,
    });
  }

  for (const lever of COST_LEVERS) {
    const current = num(values, lever.id);
    const target = targets[lever.id] ?? DEFAULT_LEVER_TARGETS[lever.id] ?? 0;
    if (current <= 0 || target <= 0) continue;

    const statusEval = evaluateMetricStatus(lever.id, current, target);
    const within = statusEval === "BETTER" || statusEval === "IN_BENCHMARK";
    const statusColor =
      statusEval === "BETTER"
        ? "GREEN"
        : statusEval === "IN_BENCHMARK"
          ? "YELLOW"
          : "RED";

    const volume = num(values, lever.volumeId);
    const overspend = current - target; // >0 when above target (bad)
    const saved = overspend > 0 ? volume * overspend : 0;

    const guidance = SOP_METRIC_GUIDANCE[lever.id];
    const fixAction = guidance?.summary || "Apply SOP levers to lower costs.";
    const sopLevers = guidance?.sopLevers || [];

    out.push({
      id: lever.id,
      metricName: lever.name,
      section: lever.section,
      format: formatFor(lever.id),
      current,
      target,
      withinBenchmark: within,
      statusColor,
      profitImpact: saved,
      leverType: "cost",
      costSaved: Math.round(saved),
      fixAction,
      sopLevers,
    });
  }

  // Suppress organic-only advertising levers when organic mode is active.
  const filtered =
    trafficSource === "organic"
      ? out.filter((p) => p.section !== "ADVERTISING")
      : out;

  // Rank strictly by dollar profit impact descending:
  // Out-of-benchmark (RED) metrics first, ordered by highest profit impact,
  // followed by yellow/green metrics so users can inspect the full funnel.
  return filtered.sort((a, b) => {
    if (a.withinBenchmark !== b.withinBenchmark) {
      return Number(a.withinBenchmark) - Number(b.withinBenchmark);
    }
    return b.profitImpact - a.profitImpact;
  });
};

// Default benchmark targets aligned with Growth Monster SOP KPIs.
export const DEFAULT_LEVER_TARGETS: Record<number, number> = {
  2: 90, // CPM max $90
  3: 1, // CTR All min 1%
  4: 5, // CPC All max $5
  5: 1, // Outbound CTR min 1%
  6: 10, // Cost per link click max $10
  9: 80, // LPV % min 80%
  11: 15, // Optin % min 15% (SOP threshold: 15%+)
  12: 60, // CPL max $60
  13: 20, // VSL watch % min 20%
  15: 10, // VSL → calendar % min 10%
  17: 80, // Booking completion % target 80%
  18: 250, // Cost per booked call max $250
  20: 60, // Show rate min 60%
  22: 25, // Close rate min 25%
  24: 2, // ROAS min 2:1
};

export const parseBenchmarkTarget = (
  text: string,
  format: MetricFormat,
): number | null => {
  if (!text) return null;
  const t = String(text).trim();
  const minMatch = t.match(/min[:\s]+\$?([0-9]+(?:\.[0-9]+)?)/i);
  const targetMatch = t.match(/target[:\s]+\$?([0-9]+(?:\.[0-9]+)?)/i);
  const atLeastMatch = t.match(/at least\s+\$?([0-9]+(?:\.[0-9]+)?)/i);
  const picked = minMatch?.[1] || targetMatch?.[1] || atLeastMatch?.[1] || null;

  let n: number;
  if (picked) {
    n = parseFloat(picked);
  } else {
    const m = t.match(/\$?\s*([0-9]+(?:\.[0-9]+)?)/);
    if (!m) return null;
    n = parseFloat(m[1]);
  }
  if (isNaN(n)) return null;
  return n;
};
