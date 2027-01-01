import { useSyncExternalStore } from "react";
import {
  BarChart3,
  Filter,
  Timer,
  CalendarCheck,
  UserCheck,
  Handshake,
  Repeat,
  type LucideIcon,
} from "lucide-react";
import {
  findStage,
  recommendSolution,
  type StageMatch,
  type StageRecommendation,
} from "@/lib/stageFinder";

/*
  Free self-audit built on the Theory of Constraints, following Fulfilment
  University Phase 6 (Constraints And Checklists 1–7):

  - A business only grows to the size of its tightest constraint.
  - Find the biggest constraint from click to close, using the numbers.
  - Fix it with the matching checklist, then find the next one and repeat.
  - The only ways to grow: more customers, or make each one worth more.

  KPIs come straight from the checklists (lead to set 15–30%, show rate 75%+,
  close rate 25%+, wrong-fit enquiries under 10–20%, first contact within 5 min).
*/

export const PROGRAM_PHASES = {
  audit: "Month 01 · Audit",
  team: "Add-on · Performance Coaching & Accountability",
  foundation: "Months 01–03 · Design & build",
  acquisition: "Add-on · Ads Management or Ads Growth",
  optimize: "Month 04+ · Manage",
} as const;

export type ProgramPhase = keyof typeof PROGRAM_PHASES;

/* Raw inputs. Numbers are "last month"; choices are scored 0–3. */
export interface AuditInputs {
  enquiries?: number;
  booked?: number;
  showed?: number;
  won?: number;
  wrongFit?: number;
  jobValue?: number;
  speed?: number;
  retention?: number;
}

export const SPEED_OPTIONS = [
  { label: "Within 5 minutes, every time (automated)", score: 3 },
  { label: "Within the hour, if someone is free", score: 2 },
  { label: "Same day or next day", score: 1 },
  { label: "Whenever we get to it", score: 0 },
];

export const RETENTION_OPTIONS = [
  { label: "Most come back, refer or stay on — and we track it", score: 3 },
  { label: "Some come back, but we don't follow up on purpose", score: 2 },
  {
    label: "Most are one-off jobs and we rarely hear from them again",
    score: 1,
  },
  { label: "We lose customers and don't really know why", score: 0 },
];

export interface ConstraintStage {
  id: string;
  label: string;
  icon: LucideIcon;
  /** Plain-language KPI target from the checklist. */
  kpi: string;
  /** The Fulfilment University checklist that alleviates this constraint. */
  checklist: string;
  phase: ProgramPhase;
  /** Key into the plan, survey and research playbooks. */
  playbookKey: "data" | "acquisition" | "conversion" | "crm" | "ai" | "team";
  title: string;
  why: string;
  fixes: string[];
}

/* Click-to-close order. On a tie, the earlier stage is fixed first. */
export const CONSTRAINT_STAGES: ConstraintStage[] = [
  {
    id: "tracking",
    label: "Knowing your numbers",
    icon: BarChart3,
    kpi: "Enquiries, booked, showed and won tracked every week",
    checklist: "Constraints And Checklists",
    phase: "foundation",
    playbookKey: "data",
    title: "You can't see where enquiries are leaking",
    why: "Every constraint is found the same way: questions, tracking and checking the work. Without the basic numbers you end up fixing whatever feels loudest, not what's actually capping growth.",
    fixes: [
      "Track five numbers every week: enquiries, booked, showed, won and average job value",
      "Record where every enquiry came from, so you know what's paying for itself",
      "Review the numbers every Monday and fix the weakest one first",
    ],
  },
  {
    id: "quality",
    label: "Enquiry quality",
    icon: Filter,
    kpi: "Wrong-fit enquiries under 10–20%",
    checklist: "Solving For Low Quality",
    phase: "foundation",
    playbookKey: "acquisition",
    title: "Too many enquiries are the wrong fit",
    why: "\"Bad leads\" is a symptom, not the real problem. They either can't afford you, aren't who you serve, or don't have the problem you solve. Find which one, then fix that.",
    fixes: [
      'Add a qualifying question to your ads and forms, for example "Are you booked a week in advance?"',
      "Say clearly who it's for and who it isn't for, before anyone books",
      "Check the real reason. Is it no budget, or is the value not coming across on the call?",
    ],
  },
  {
    id: "speed",
    label: "Speed to reply",
    icon: Timer,
    kpi: "First contact within 5 minutes",
    checklist: "Setting Checklist",
    phase: "foundation",
    playbookKey: "conversion",
    title: "Enquiries go cold before you reply",
    why: "Within the first few minutes, people remember your ad and still want what they asked for. Every hour you wait, fewer pick up and fewer book.",
    fixes: [
      "Reply to every new enquiry within 5 minutes, with an automatic first text and a call task",
      "Call from a local number and keep trying on day one, not just once",
      "Run a follow-up sequence so nobody has to remember to chase",
    ],
  },
  {
    id: "booking",
    label: "Enquiry → booked",
    icon: CalendarCheck,
    kpi: "15–30% of enquiries booked",
    checklist: "Setting Checklist · High CPBC Checklist",
    phase: "foundation",
    playbookKey: "conversion",
    title: "Enquiries aren't turning into booked calls or quotes",
    why: "If plenty of people enquire but few book, one step between the first click and the booking page is off. Find that step and fix it before you spend more on ads.",
    fixes: [
      "Have a real conversation before the booking. Calls set by a person show up and close better",
      "Check each step from ad to page to booking form to find the one that's under target",
      "Follow up every enquiry that didn't book, by text, call and email",
    ],
  },
  {
    id: "show",
    label: "Show-up rate",
    icon: UserCheck,
    kpi: "75%+ of booked calls show up",
    checklist: "Show Rates Checklist",
    phase: "foundation",
    playbookKey: "conversion",
    title: "Booked calls aren't showing up",
    why: "Every no-show is a paid-for enquiry wasted and a gap in your day. Show rate is usually the fastest number to lift.",
    fixes: [
      "Ask people to confirm they can definitely make the time when they book",
      "Send a personal confirmation text, plus reminders the day before and the hour before",
      "Send something useful before the call that shows why it's worth turning up",
    ],
  },
  {
    id: "close",
    label: "Close rate",
    icon: Handshake,
    kpi: "25%+ of calls that show become customers",
    checklist: "Close Rate Checklist",
    phase: "team",
    playbookKey: "team",
    title: "Calls aren't turning into customers",
    why: "When the right people show up but don't buy, the gap is in the sales conversation. That's a skill your team can be coached on.",
    fixes: [
      "Record sales calls, review them weekly and work on one or two fixes at a time",
      'Book the next step on the call instead of leaving "I\'ll think about it" open',
      "Run a 3–4 week sales coaching sprint until close rate holds at 25% or better",
    ],
  },
  {
    id: "retention",
    label: "Repeat & referral",
    icon: Repeat,
    kpi: "Customers come back, refer or stay on",
    checklist: "Hypothetical Max",
    phase: "optimize",
    playbookKey: "crm",
    title: "Customers aren't worth as much as they could be",
    why: "There are only two ways to grow: get more customers or make each one worth more. If customers leave or never come back, you're refilling a leaky bucket every month.",
    fixes: [
      "Work out your ceiling: new customers a month divided by the share you lose each month",
      "Find the top reason customers leave or don't come back, and fix that first",
      "Add a repeat, maintenance or ongoing offer so each customer is worth more",
    ],
  },
];

/* A stage only counts as the constraint when it scores 0–1 out of 3. */
export const BOTTLENECK_MAX_SCORE = 1;

export const healthLabel = (pct: number) => {
  if (pct >= 80) return { label: "Strong", tone: "text-primary" };
  if (pct >= 60) return { label: "Solid", tone: "text-primary" };
  if (pct >= 40) return { label: "Leaking", tone: "text-foreground" };
  return { label: "Critical", tone: "text-destructive" };
};

export interface AuditScoredLayer {
  id: string;
  label: string;
  icon: LucideIcon;
  score: number;
  pct: number;
  phase: string;
  kpi: string;
  /** What we measured, in plain words (e.g. "42%"), or "Not tracked". */
  measured: string;
}

export interface LeakEstimate {
  currentJobs: number;
  /** Jobs per month if the constraint hit its KPI. */
  fixedJobs: number;
  extraJobs: number;
  /** Extra revenue per month, when an average job value is known. */
  extraRevenue: number | null;
}

export interface AuditResult {
  overall: number;
  health: { label: string; tone: string };
  /** True only when a stage scored 0–1/3. False means nothing is broken. */
  hasBottleneck: boolean;
  bottleneckId: string;
  /** Key used by the plan, survey and research playbooks. */
  playbookKey: string;
  bottleneckLabel: string;
  bottleneckTitle: string;
  bottleneckWhy: string;
  bottleneckPhase: string;
  /** Checklist that alleviates the constraint. */
  checklist: string;
  fixes: string[];
  secondaryLabels: string[];
  leak: LeakEstimate | null;
  answers: Record<string, number>;
  answerLabels: Record<string, string>;
  scored: AuditScoredLayer[];
  /** Where they are on the ladder, from the stage questions. */
  stage: StageMatch | null;
  /** The rung that fits their stage, adjusted by the numbers. */
  recommendation: StageRecommendation | null;
}

/* When nothing is broken, the constraint is volume or capacity. */
export const SCALE_TITLE = "Nothing is broken — your limit is volume";
export const SCALE_WHY =
  "Every stage from enquiry to customer is on target. When the conversion steps are healthy, the next constraint is how many enquiries come in, or how much work you can take on. Grow those, then check again.";

export const SCALE_MOVES = [
  "Work out your ceiling: how many jobs a month you can deliver well",
  "Add enquiry volume from the channel that already converts best",
  "Add capacity before you add volume, so the next constraint isn't delivery",
];

/* Checklist KPI targets used for the leak estimate. */
const KPI_RATE = { booking: 0.15, show: 0.75, close: 0.25 } as const;

const num = (v: number | undefined) =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : undefined;

const ratio = (top?: number, bottom?: number) =>
  top !== undefined && bottom !== undefined && bottom > 0
    ? Math.min(top / bottom, 1)
    : undefined;

const band = (value: number | undefined, cuts: [number, number, number]) => {
  if (value === undefined) return 0;
  if (value >= cuts[0]) return 3;
  if (value >= cuts[1]) return 2;
  if (value >= cuts[2]) return 1;
  return 0;
};

const pctText = (v?: number) =>
  v === undefined ? "Not tracked" : `${Math.round(v * 100)}%`;

export const computeAuditResult = (
  answers: Record<string, number>,
  stageAnswers: Record<string, string> = {},
): AuditResult => {
  const enquiries = num(answers.enquiries);
  const booked = num(answers.booked);
  const showed = num(answers.showed);
  const won = num(answers.won);
  const wrongFit = num(answers.wrongFit);
  const jobValue = num(answers.jobValue);

  const bookRate = ratio(booked, enquiries);
  const showRate = ratio(showed, booked);
  const closeRate = ratio(won, showed);
  const wrongRate = ratio(wrongFit, enquiries);

  const coreKnown = [enquiries, booked, showed, won].filter(
    (v) => v !== undefined,
  ).length;

  const scores: Record<string, { score: number; measured: string }> = {
    tracking: {
      score:
        coreKnown === 4 ? 3 : coreKnown === 3 ? 2 : coreKnown === 2 ? 1 : 0,
      measured: `${coreKnown} of 4 numbers known`,
    },
    // Lower is better for wrong-fit share. Not measured counts as holding.
    quality: {
      score:
        wrongRate === undefined
          ? enquiries === undefined
            ? 0
            : 2
          : wrongRate <= 0.1
            ? 3
            : wrongRate <= 0.2
              ? 2
              : wrongRate <= 0.35
                ? 1
                : 0,
      measured:
        wrongRate === undefined
          ? "Not measured"
          : `${Math.round(wrongRate * 100)}% wrong fit`,
    },
    speed: {
      score: answers.speed ?? 0,
      measured:
        SPEED_OPTIONS.find((o) => o.score === answers.speed)?.label ??
        "Not answered",
    },
    booking: {
      score: band(bookRate, [0.3, 0.15, 0.08]),
      measured: pctText(bookRate),
    },
    show: {
      score: band(showRate, [0.75, 0.6, 0.45]),
      measured: pctText(showRate),
    },
    close: {
      score: band(closeRate, [0.25, 0.18, 0.12]),
      measured: pctText(closeRate),
    },
    retention: {
      score: answers.retention ?? 0,
      measured:
        RETENTION_OPTIONS.find((o) => o.score === answers.retention)?.label ??
        "Not answered",
    },
  };

  const scored: AuditScoredLayer[] = CONSTRAINT_STAGES.map((stage) => {
    const { score, measured } = scores[stage.id];
    return {
      id: stage.id,
      label: stage.label,
      icon: stage.icon,
      score,
      pct: Math.round((score / 3) * 100),
      phase: PROGRAM_PHASES[stage.phase],
      kpi: stage.kpi,
      measured,
    };
  });

  const overall = Math.round(
    (scored.reduce((sum, s) => sum + s.score, 0) /
      (CONSTRAINT_STAGES.length * 3)) *
      100,
  );

  // Stable sort keeps click-to-close order on ties.
  const ranked = [...scored].sort((a, b) => a.score - b.score);
  const tightest = ranked[0];
  const stage =
    CONSTRAINT_STAGES.find((s) => s.id === tightest.id) ?? CONSTRAINT_STAGES[0];
  const hasBottleneck = tightest.score <= BOTTLENECK_MAX_SCORE;

  const secondaryLabels = hasBottleneck
    ? ranked
        .slice(1)
        .filter((s) => s.score <= BOTTLENECK_MAX_SCORE)
        .map((s) => s.label)
    : [];

  // Leak in their own numbers: jobs a month if the constraint hit its KPI.
  let leak: LeakEstimate | null = null;
  if (
    hasBottleneck &&
    (stage.id === "booking" || stage.id === "show" || stage.id === "close") &&
    enquiries !== undefined &&
    bookRate !== undefined &&
    showRate !== undefined &&
    closeRate !== undefined
  ) {
    const rates = { booking: bookRate, show: showRate, close: closeRate };
    const current = enquiries * rates.booking * rates.show * rates.close;
    rates[stage.id] = Math.max(rates[stage.id], KPI_RATE[stage.id]);
    const fixed = enquiries * rates.booking * rates.show * rates.close;
    const extraJobs = Math.max(fixed - current, 0);
    leak = {
      currentJobs: Math.round(current * 10) / 10,
      fixedJobs: Math.round(fixed * 10) / 10,
      extraJobs: Math.round(extraJobs * 10) / 10,
      extraRevenue:
        jobValue !== undefined ? Math.round(extraJobs * jobValue) : null,
    };
  }

  // Stage first: where they are on the ladder, then the rung that fits it.
  // The numbers can only reorder the recommendation, never inflate it.
  const growthStage = findStage(stageAnswers);
  const recommendation = growthStage
    ? recommendSolution(growthStage, {
        hasBottleneck,
        bottleneckId: stage.id,
        bottleneckLabel: stage.label,
      })
    : null;

  const answerLabels: Record<string, string> = {};
  const numberLabels: [string, number | undefined][] = [
    ["Enquiries last month", enquiries],
    ["Booked calls or quotes", booked],
    ["Showed up", showed],
    ["Became customers", won],
    ["Wrong-fit enquiries", wrongFit],
    ["Average job value (A$)", jobValue],
  ];
  for (const [label, value] of numberLabels) {
    if (value !== undefined) answerLabels[label] = String(value);
  }
  answerLabels["Speed to reply"] = scores.speed.measured;
  answerLabels["Repeat & referral"] = scores.retention.measured;
  if (growthStage) {
    answerLabels["Growth stage"] = `${growthStage.step} — ${growthStage.name}`;
    for (const [label, value] of Object.entries(growthStage.answerLabels)) {
      answerLabels[label] = value;
    }
  }
  if (recommendation) {
    answerLabels["Recommended rung"] =
      `${recommendation.name} (${recommendation.price})`;
  }

  return {
    overall,
    health: healthLabel(overall),
    hasBottleneck,
    bottleneckId: stage.id,
    playbookKey: stage.playbookKey,
    bottleneckLabel: stage.label,
    bottleneckTitle: hasBottleneck ? stage.title : SCALE_TITLE,
    bottleneckWhy: hasBottleneck ? stage.why : SCALE_WHY,
    bottleneckPhase: PROGRAM_PHASES[stage.phase],
    checklist: stage.checklist,
    fixes: hasBottleneck ? stage.fixes : SCALE_MOVES,
    secondaryLabels,
    leak,
    answers: { ...answers },
    answerLabels,
    scored,
    stage: growthStage,
    recommendation,
  };
};

/* Shared copy helpers so every surface describes the result the same way. */
export const auditFocusLine = (audit: AuditResult): string =>
  audit.hasBottleneck
    ? `${audit.bottleneckLabel} — ${audit.bottleneckTitle}`
    : `No broken stage — limit is volume or capacity (watch: ${audit.bottleneckLabel})`;

export const auditFocusShort = (audit: AuditResult): string =>
  audit.hasBottleneck
    ? `${audit.bottleneckLabel} constraint`
    : `${audit.bottleneckLabel} (stage to watch)`;

/* ------------------------------------------------------------------ */
/* Session store — the audit publishes its result, the plan request    */
/* form reads it so the request always carries the audit findings.     */
/* ------------------------------------------------------------------ */

type Listener = () => void;

let currentResult: AuditResult | null = null;
const listeners = new Set<Listener>();

const emit = () => {
  listeners.forEach((listener) => listener());
};

export const setAuditResult = (result: AuditResult | null) => {
  currentResult = result;
  emit();
};

export const getAuditResult = () => currentResult;

export const subscribeAuditResult = (listener: Listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useAuditResult = (): AuditResult | null =>
  useSyncExternalStore(subscribeAuditResult, getAuditResult, getAuditResult);
