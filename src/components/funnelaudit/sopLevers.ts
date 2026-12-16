// SOP Levers to Pull for Each Metric
// Source: Growth Monster SOP "The Levers To Pull For Each Metric"
// (https://docs.google.com/document/d/1TVyTF8-AF8ajsbOjfk8KxgWqfA3GLspLmkCYAkSyHPM/edit?usp=sharing)

export type MetricPerformanceStatus =
  | "BETTER" // Green: beating benchmark (e.g. higher conversion, lower cost)
  | "IN_BENCHMARK" // Yellow: within target range
  | "BELOW"; // Red: outside / failing benchmark (e.g. lower conversion, excessive cost)

export interface SopMetricGuidance {
  id: number;
  name: string;
  sopTargetLabel: string;
  // Type tells the status evaluator which direction is "better":
  // "higher": higher is better (conversion rates, CTR, ROAS)
  // "lower": lower is better (costs, CPM, CPC, CPL, CPBC)
  // "neutral": info/volume metric (no hard pass/fail unless benchmark given)
  direction: "higher" | "lower" | "neutral";
  // Default range [min, max] or single threshold
  defaultRange: [number, number];
  summary: string;
  sopLevers: string[];
  diagnosticQuestions?: string[];
  tools?: string[];
}

export const SOP_METRIC_GUIDANCE: Record<number, SopMetricGuidance> = {
  // --- ADVERTISING ---
  1: {
    id: 1,
    name: "Ad Spend",
    sopTargetLabel: "2:1 LTGP:CAC ratio maintained",
    direction: "neutral",
    defaultRange: [0, Infinity],
    summary:
      "Always spend as much as you can whilst maintaining a 2:1 LTGP:CAC ratio. The moment that ratio drops below 2:1, find the constraint and fix it — then spend more until it drops.",
    sopLevers: [
      "Maintain a 2:1 LTGP:CAC ratio as your scaling guardrail.",
      "The moment ratio drops below 2:1, find the constraint in the funnel and fix it.",
      "Once constraint is fixed, increase spend until the ratio drops again.",
    ],
  },
  2: {
    id: 2,
    name: "CPM",
    sopTargetLabel: "$30 - $90",
    direction: "lower",
    defaultRange: [30, 90],
    summary:
      "Influenced by ad style, keywords, ad account history, and failed payments. High CPMs often mean Facebook is penalising the account.",
    sopLevers: [
      "Check compliance: FB gives higher CPMs to ads using guarantees or large money claims instead of outright banning.",
      "Check account history: failed payments routinely push CPMs up.",
      "If CPMs are extremely high for no apparent reason, FB may have shadow-banned the account — switch to an agency ad account.",
      "Test broader audiences and softer compliance-friendly ad angles.",
    ],
  },
  3: {
    id: 3,
    name: "CTR (All)",
    sopTargetLabel: "1% - 3%",
    direction: "higher",
    defaultRange: [1, 3],
    summary:
      "Determined specifically by the first 3 lines of copy, the thumbnail/creative hook, and audience quality.",
    sopLevers: [
      "Diagnose: are leads/bookings qualified? If YES but CTR is low → change the ad. If NO and CTR is low → it's most likely the audience.",
      "Make hooks/leads more appealing so more people click to read/see more.",
      "Look at highest-performing ads, identify the winning angle, and build variations/controls around it.",
      "Test new audiences — if shown to the wrong audience, they won't engage (CTR ALL is primarily an engagement metric).",
    ],
    diagnosticQuestions: [
      "Are incoming leads qualified? Yes → rework first 3 lines of copy + creative. No → test new audiences.",
    ],
  },
  4: {
    id: 4,
    name: 'Cost per CTR ("CPC All")',
    sopTargetLabel: "$2 - $5",
    direction: "lower",
    defaultRange: [2, 5],
    summary:
      "Lagging indicator of CPM + CTR (All). Fix by improving ad engagement or reducing CPM.",
    sopLevers: [
      "CPC All is the lagging indicator of CPM + CTR (All).",
      "Lift CTR (All) above 2% via stronger hooks and thumb-stoppers.",
      "Lower CPM by cleaning compliance flags, resolving failed payments, or moving to an agency ad account.",
    ],
  },
  5: {
    id: 5,
    name: "Outbound CTR (Link Clicks)",
    sopTargetLabel: "1%+",
    direction: "higher",
    defaultRange: [1, 1.5],
    summary:
      "Influenced by the strength of the CTA, the desirability of the ad, and how 'new and different' the offer is perceived.",
    sopLevers: [
      "Strengthen the CTA inside the ad copy and on the creative end-card.",
      "Increase desirability: frame the mechanism as new, proprietary, and different.",
      "Tighten targeting: if ads are hyper-specific but shown broadly, off-target viewers won't click.",
    ],
  },
  6: {
    id: 6,
    name: "Cost per Outbound or Link Click",
    sopTargetLabel: "$5 - $10",
    direction: "lower",
    defaultRange: [5, 10],
    summary:
      "Lagging indicator of CPM + Outbound CTR. Driven by ad desirability, CTA strength, and targeting.",
    sopLevers: [
      "Cost per link click = CPM ÷ (Outbound CTR × 1000).",
      "Improve Outbound CTR above 1% with clearer value-driven CTAs.",
      "Pause creatives with high link-click costs and duplicate winning hooks.",
    ],
  },
  7: {
    id: 7,
    name: "Nº of Clicks",
    sopTargetLabel: "Pull Real data",
    direction: "neutral",
    defaultRange: [0, Infinity],
    summary: "Total traffic volume generated by advertising.",
    sopLevers: [
      "Ensure sufficient click volume (minimum 100+ clicks) before drawing statistical conclusions.",
    ],
  },
  8: {
    id: 8,
    name: "Nº of Landing Page Views",
    sopTargetLabel: "Pull Real data",
    direction: "neutral",
    defaultRange: [0, Infinity],
    summary: "Number of visitors whose browsers fully loaded the landing page.",
    sopLevers: ["Compare directly against Clicks to identify dropped traffic."],
  },
  9: {
    id: 9,
    name: "Landing Page View %",
    sopTargetLabel: "Min 80%",
    direction: "higher",
    defaultRange: [80, 95],
    summary:
      "Purely based on how fast the website/funnel loads. Every second of delay quietly bleeds ad spend.",
    sopLevers: [
      "Test page speed using Pingdom / Google PageSpeed Insights.",
      "Compress heavy hero images, remove blocking scripts, and defer non-critical CSS.",
      "Audit mobile load speed specifically — 1-2s slower on mobile loses 20-30% of paid clicks.",
      "Verify tracking pixel fires immediately on DOM load, not after full page render.",
    ],
    tools: ["Pingdom (tools.pingdom.com)", "Google PageSpeed Insights"],
  },

  // --- FUNNEL ---
  10: {
    id: 10,
    name: "Nº of Leads",
    sopTargetLabel: "Pull Real data",
    direction: "neutral",
    defaultRange: [0, Infinity],
    summary: "Total leads/opt-ins captured.",
    sopLevers: ["Volume metric feed into downstream calendar views."],
  },
  11: {
    id: 11,
    name: "Optin Rate",
    sopTargetLabel: "15%+ (Target 20-40%)",
    direction: "higher",
    defaultRange: [15, 40],
    summary:
      "Congruency from ad to opt-in page is the biggest lever. Carry the exact angle that earned the click onto the page headline.",
    sopLevers: [
      "AD-TO-PAGE CONGRUENCY: match headline, hook, visual style, and promise to the winning ad.",
      "Increase desire + perceived novelty ('new & different') on the opt-in page.",
      "Reduce form friction: name + email only on step 1.",
      "Add above-the-fold social proof (logos, metrics, testimonial quotes).",
    ],
  },
  12: {
    id: 12,
    name: "Cost Per Lead",
    sopTargetLabel: "$30 - $60",
    direction: "lower",
    defaultRange: [30, 60],
    summary:
      "Lagging indicator of Cost per Link Click and Optin Rate. Fix the upstream lever to lower CPL.",
    sopLevers: [
      "CPL is the lagging indicator of: cost per link click and optin rate.",
      "If Link CPC is high → refresh ad hooks and CTAs.",
      "If Optin Rate is low → tighten ad-to-page congruency.",
    ],
  },
  13: {
    id: 13,
    name: "VSL Watch Rate",
    sopTargetLabel: "Min 20% (startup) | Target 60%",
    direction: "higher",
    defaultRange: [20, 60],
    summary:
      "The VSL/DSL plays a major role in conversion. Pacing, hooks, and pattern interrupts drive retention.",
    sopLevers: [
      "Rewrite VSL hook: the first 15-30 seconds determine whether viewers stay.",
      "Tighten pacing and insert pattern interrupts (visual changes, slides, b-roll) every 2 minutes.",
      "Reinforce the core proprietary mechanism so viewers feel they cannot get this elsewhere.",
      "Test shorter VSL length if drop-off happens consistently before the pitch.",
    ],
  },
  14: {
    id: 14,
    name: "Nº of Calendar Page Views",
    sopTargetLabel: "Pull Real data",
    direction: "neutral",
    defaultRange: [0, Infinity],
    summary: "Visitors who reached the booking calendar.",
    sopLevers: ["Track drop-off between VSL completion and calendar landing."],
  },
  15: {
    id: 15,
    name: "Lead → Book (or VSL → Calendar)",
    sopTargetLabel: "If optin: 30% | If direct to VSL: 10%",
    direction: "higher",
    defaultRange: [10, 30],
    summary:
      "Direct contributors: ad congruency, VSL consumption, calendar availability & friction, and VSL length.",
    sopLevers: [
      "Check calendar availability: low availability instantly kills bookings.",
      "Reduce calendar questions: the more questions on the form, the fewer bookings.",
      "Test no VSL/DSL (direct to calendar) if audiences are already warm.",
      "Indirect contributor: lift ad quality (more desirability, embedded proof, perceived novelty).",
    ],
  },
  16: {
    id: 16,
    name: "Nº of Bookings",
    sopTargetLabel: "Pull Real data",
    direction: "neutral",
    defaultRange: [0, Infinity],
    summary: "Total strategy/audit calls scheduled.",
    sopLevers: ["Volume feed into show-up and sales calls."],
  },
  17: {
    id: 17,
    name: "Booking Page Completion Rate",
    sopTargetLabel: "Target 80%",
    direction: "higher",
    defaultRange: [75, 90],
    summary:
      "Calendar views that complete scheduling. Keep friction low and confirm availability.",
    sopLevers: [
      "Ensure timeslots are available within the next 48-72 hours (delay drops intent).",
      "Split long qualification forms: schedule time first, ask questions on thank-you page.",
      "Mobile optimize the booking widget — prevent horizontal scroll and awkward date pickers.",
    ],
  },
  18: {
    id: 18,
    name: "Cost Per Qualified Booked Call",
    sopTargetLabel: "$100 - $250",
    direction: "lower",
    defaultRange: [100, 250],
    summary:
      "Lagging indicator of: (if optin) CPL & lead-to-book rate; (if direct) link CPC & click-to-book rate.",
    sopLevers: [
      "If optin funnel: pull levers on CPL and lead-to-book conversion rate.",
      "If no optin (direct): pull levers on cost per link click and click-to-book conversion.",
      "Filter for QUALIFIED calls — cheap junk bookings are a false economy.",
    ],
  },

  // --- SALES ---
  19: {
    id: 19,
    name: "Nº of People who Showed-Up",
    sopTargetLabel: "Pull Real data",
    direction: "neutral",
    defaultRange: [0, Infinity],
    summary: "Prospects who attended the scheduled sales conversation.",
    sopLevers: ["Review attendance vs booked calls weekly."],
  },
  20: {
    id: 20,
    name: "Show-up Rate",
    sopTargetLabel: "50%+ B2C | 75%+ B2B",
    direction: "higher",
    defaultRange: [60, 75],
    summary:
      "Everything between booking and the call impacts show rate. It's not 'if' you do reminders, but 'how well'.",
    sopLevers: [
      "Thank you page: clear expectations, personal video from the founder.",
      "3-touch reminder sequence: confirmation email + SMS (24h, 2h, 15m).",
      "Send value videos / case studies for prospect to consume before call.",
      "Confirming calls: call to confirm, but QC HOW it's handled — bad calls make prospects cancel.",
      "Provide coaching and call quality control on confirmation reps.",
    ],
  },
  21: {
    id: 21,
    name: "Nº of Deals Closed",
    sopTargetLabel: "Pull Real data",
    direction: "neutral",
    defaultRange: [0, Infinity],
    summary: "Paying clients signed from attended calls.",
    sopLevers: ["Direct revenue driver of the entire system."],
  },
  22: {
    id: 22,
    name: "Close Rate",
    sopTargetLabel: "25%+",
    direction: "higher",
    defaultRange: [25, 40],
    summary:
      "Quality of the sales call and process used are the only levers. Use pre-call assets to frame the prospect.",
    sopLevers: [
      "QC sales calls: quality of the call and sales process used are the only levers to pull.",
      "Incorporate objection handling framework & record/review 1 call daily.",
      "Send a 'pre-call' video explaining the solution in depth so prospects show up in a better frame of mind.",
      "Tighten the offer: stronger guarantee, clearer deliverables, reduced perceived risk.",
    ],
  },

  // --- PROFITABILITY ---
  23: {
    id: 23,
    name: "Estimated Lifetime Value (LTV)",
    sopTargetLabel: "Add your revenue number",
    direction: "higher",
    defaultRange: [5000, Infinity],
    summary:
      "Depicts revenue return alongside CPA. Increase by making clients stay longer and/or pay more.",
    sopLevers: [
      "Make clients stay longer (retention) and/or make more from each client (upsells/pricing).",
      "Usually comes down to simply having a better, more dependable service.",
      "Introduce continuity, retainers, or backend delivery expansions.",
    ],
  },
  24: {
    id: 24,
    name: "Return on Ad Spend (ROAS)",
    sopTargetLabel: "Revenue 5:1 min | Cash 2:1 min",
    direction: "higher",
    defaultRange: [2, 5],
    summary:
      "Revenue ROAS min 5:1. Cash ROAS min 2:1. If Cash ROAS < 2:1 and close rate < 25%, fix close rate first.",
    sopLevers: [
      "If Cash ROAS < 2:1 but Close Rate < 25% → increase close rate; this usually solves cash ROAS.",
      "If Close Rate > 25% but LTGP:CAC < 2:1 → increase prices.",
      "Increase front-end cash collection: collect 3-4 months in advance or increase upfront cash %.",
      "Decrease CPA/CAC by fixing upstream funnel leaks.",
      "Decrease COGS (fulfillment cost).",
    ],
  },
  25: {
    id: 25,
    name: "Marketing Expenses (weekly)",
    sopTargetLabel: "Agency/team retainer",
    direction: "neutral",
    defaultRange: [0, Infinity],
    summary: "Fixed marketing and management expenses.",
    sopLevers: ["Factor into ROMI to understand true net return."],
  },
  26: {
    id: 26,
    name: "Return on Marketing Investment (ROMI)",
    sopTargetLabel: "200%+",
    direction: "higher",
    defaultRange: [200, 500],
    summary: "Total revenue generated per dollar of all marketing expenses.",
    sopLevers: [
      "Holistic profitability metric covering both ad spend and team retainers.",
    ],
  },
};

/**
 * Evaluate metric status against benchmark:
 * - "BETTER" (Green): performing better than target
 * - "IN_BENCHMARK" (Yellow): sitting within benchmark range
 * - "BELOW" (Red): underperforming / outside target
 */
export const evaluateMetricStatus = (
  metricId: number,
  currentValue: number,
  customTarget?: number,
): MetricPerformanceStatus | null => {
  if (isNaN(currentValue) || currentValue <= 0) return null;
  const guidance = SOP_METRIC_GUIDANCE[metricId];
  if (!guidance || guidance.direction === "neutral") return null;

  const [defaultMin, defaultMax] = guidance.defaultRange;
  const minTarget = customTarget !== undefined ? customTarget : defaultMin;

  if (guidance.direction === "higher") {
    // Higher is better (e.g. Optin Rate target 15-40%)
    const maxTarget =
      customTarget !== undefined
        ? Math.max(customTarget * 1.5, defaultMax)
        : defaultMax;
    if (currentValue >= maxTarget) return "BETTER"; // Green: beating benchmark
    if (currentValue >= minTarget) return "IN_BENCHMARK"; // Yellow: inside benchmark
    return "BELOW"; // Red: below benchmark
  }

  if (guidance.direction === "lower") {
    // Lower is better (e.g. CPL target $30 - $60)
    const lowerIsBetter = minTarget; // lower bound
    const upperLimit = defaultMax;
    if (currentValue < lowerIsBetter) return "BETTER"; // Green: cheaper than target
    if (currentValue <= upperLimit) return "IN_BENCHMARK"; // Yellow: within acceptable range
    return "BELOW"; // Red: too expensive
  }

  return null;
};
