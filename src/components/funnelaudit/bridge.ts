import { FunnelStage } from "./types";

// Metric IDs from the official Funnel Tracking sheet that map 1:1 to a
// funnel stage volume. Keeping this bridge in one place means the simple
// "your numbers" form, the 26-metric sheet and the stage table never drift.
export const STAGE_TO_METRIC: Record<string, number> = {
  "Ad Clicks": 7,
  "Landing Page Views": 8,
  "Leads / Opt-ins": 10,
  "Calendar Page Views": 14,
  "Booked Calls": 16,
  "Showed Calls": 19,
  "Closed Deals": 21,
};

const num = (v?: string): number => {
  const n = parseFloat(v || "");
  return isNaN(n) ? 0 : n;
};

/** Push stage volumes into the tracking-sheet metric values. */
export const metricsFromStages = (
  stages: FunnelStage[],
  values: Record<number, string>,
): Record<number, string> => {
  const next = { ...values };
  stages.forEach((s) => {
    const id = STAGE_TO_METRIC[s.stageName];
    if (id) next[id] = s.volume > 0 ? String(s.volume) : "";
  });

  // VSL watchers are not a raw metric — the sheet tracks a watch rate.
  const watchers =
    stages.find((s) => s.stageName === "VSL Watchers")?.volume ?? 0;
  const leads =
    stages.find((s) => s.stageName === "Leads / Opt-ins")?.volume ?? 0;
  if (watchers > 0 && leads > 0) {
    next[13] = String(Math.round((watchers / leads) * 10000) / 100);
  }
  return next;
};

/** Pull tracking-sheet metric values back into stage volumes. */
export const stagesFromMetrics = (
  stages: FunnelStage[],
  values: Record<number, string>,
): FunnelStage[] => {
  const leads = num(values[10]);
  const watchRate = num(values[13]);

  return stages.map((s) => {
    const id = STAGE_TO_METRIC[s.stageName];
    if (id) {
      const v = num(values[id]);
      return v > 0 ? { ...s, volume: v } : s;
    }
    if (s.stageName === "VSL Watchers" && leads > 0 && watchRate > 0) {
      return { ...s, volume: Math.round((leads * watchRate) / 100) };
    }
    return s;
  });
};

export const blankMetrics = (): Record<number, string> => {
  const out: Record<number, string> = {};
  for (let i = 1; i <= 26; i++) out[i] = "";
  for (let i = 40; i <= 50; i++) out[i] = "";
  return out;
};
