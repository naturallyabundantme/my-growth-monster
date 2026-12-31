import { useSyncExternalStore } from "react";
import {
  Database,
  Magnet,
  MousePointerClick,
  Workflow,
  Bot,
  Users,
  type LucideIcon,
} from "lucide-react";

/* The six layers of the machine, in the order the install builds them.
   Each layer carries the phase of the program where it gets fixed, so the audit
   result always points at a real step in our process. */
export const PROGRAM_PHASES = {
  audit: "Month 01 · Audit",
  team: "Add-on · Performance Coaching & Accountability",
  foundation: "Months 01–03 · Design & build",
  acquisition: "Add-on · Ads Management or Ads Growth",
  optimize: "Month 04+ · Manage & report",
  handover: "Month 04+ · Manage & report",
} as const;

export type ProgramPhase = keyof typeof PROGRAM_PHASES;

export interface AuditLayer {
  id: string;
  label: string;
  icon: LucideIcon;
  phase: ProgramPhase;
  question: string;
  options: { label: string; score: number }[];
  bottleneck: { title: string; why: string; fixes: string[] };
}

export const AUDIT_LAYERS: AuditLayer[] = [
  {
    id: "data",
    label: "Data & attribution",
    icon: Database,
    phase: "foundation",
    question:
      "When a new lead comes in, can you trace it back to the exact ad, page or post that created it?",
    options: [
      {
        label: "Yes — every lead is attributed to the dollar that bought it",
        score: 3,
      },
      { label: "Mostly — we know the channel, not the exact source", score: 2 },
      { label: "Roughly — we go on gut feel", score: 1 },
      { label: "No — we have no idea what's actually working", score: 0 },
    ],
    bottleneck: {
      title: "You're flying blind on attribution",
      why: "Without clean tracking you can't tell which channel, offer or creative produces revenue — so every budget decision is a guess and every win is hard to repeat.",
      fixes: [
        "Put UTMs, call tracking and a CRM source field on every single lead",
        "Report on cost per booked call and cost per closed deal, not clicks",
        "Tag every campaign to a revenue outcome before you spend another dollar",
      ],
    },
  },
  {
    id: "acquisition",
    label: "Acquisition engine",
    icon: Magnet,
    phase: "acquisition",
    question: "How predictable are new qualified conversations each week?",
    options: [
      { label: "Very — we know our numbers and can dial them up", score: 3 },
      { label: "Fairly — but it swings month to month", score: 2 },
      { label: "Unpredictable — mostly word of mouth and referrals", score: 1 },
      { label: "We're not generating enough at all", score: 0 },
    ],
    bottleneck: {
      title: "Your pipeline isn't filling predictably",
      why: "If new conversations arrive by luck, revenue swings with them. Growth needs a repeatable acquisition engine, not a good month.",
      fixes: [
        "Lock one proven offer and one primary channel before adding more",
        "Build creative and landing page variants and test them weekly",
        "Set a target cost per qualified conversation and hold the channel to it",
      ],
    },
  },
  {
    id: "conversion",
    label: "Conversion & follow-up",
    icon: MousePointerClick,
    phase: "optimize",
    question: "How fast does a brand-new lead hear from you?",
    options: [
      { label: "Under 60 seconds — fully automated", score: 3 },
      { label: "Same day, but someone has to remember", score: 2 },
      { label: "Within a day or two", score: 1 },
      { label: "Whenever someone gets around to it", score: 0 },
    ],
    bottleneck: {
      title: "Leads are going cold before they convert",
      why: "Speed-to-lead is the cheapest growth lever you own. Every hour of delay cuts the chance of a real conversation, and paid leads you never call are pure waste.",
      fixes: [
        "Automate first contact under 60 seconds — SMS, email and a task",
        "Add a 7-touch follow-up sequence that runs without anyone remembering",
        "Track show rate and follow-up rate weekly, not just lead count",
      ],
    },
  },
  {
    id: "crm",
    label: "CRM & pipeline ops",
    icon: Workflow,
    phase: "foundation",
    question:
      "If your best salesperson left tomorrow, would the pipeline still run?",
    options: [
      { label: "Yes — every deal and next step lives in the system", score: 3 },
      { label: "Mostly — a few things live in their head", score: 2 },
      { label: "No — a lot depends on that one person", score: 1 },
      { label: "There isn't a real pipeline to speak of", score: 0 },
    ],
    bottleneck: {
      title: "Your pipeline lives in people's heads",
      why: "When the process depends on one person, growth stops the moment they're busy, sick or gone. That's the difference between a growth system and a growth machine.",
      fixes: [
        "Define pipeline stages with clear exit criteria for each one",
        "Automate stage movement, tasks and handoffs inside the CRM",
        "Make the CRM the only place a deal is allowed to live",
      ],
    },
  },
  {
    id: "ai",
    label: "AI agents & reporting",
    icon: Bot,
    phase: "optimize",
    question: "How do you decide what to fix next?",
    options: [
      { label: "A weekly numbers review with ranked priorities", score: 3 },
      { label: "Monthly, when something feels off", score: 2 },
      { label: "Whoever shouts loudest, or the newest idea", score: 1 },
      { label: "We don't review anything", score: 0 },
    ],
    bottleneck: {
      title: "You're deciding on instinct, not numbers",
      why: "Without a weekly numbers review you fix whatever feels loudest, effort spreads thin, and nothing compounds. The machine can't self-improve if nobody reads the dials.",
      fixes: [
        "One dashboard, five numbers, reviewed every Monday",
        "Rank every fix by revenue impact before starting any of them",
        "Let AI agents handle qualification, follow-up and reporting summaries",
      ],
    },
  },
  {
    id: "team",
    label: "Team & SOPs",
    icon: Users,
    phase: "team",
    question:
      "Is your growth work documented well enough that someone new could run it?",
    options: [
      { label: "Yes — SOPs, recorded training and a certified team", score: 3 },
      { label: "Some processes are written down", score: 2 },
      { label: "It's all in one person's head", score: 1 },
      { label: "Nothing is documented", score: 0 },
    ],
    bottleneck: {
      title: "The machine depends on you",
      why: "Undocumented growth work can't be delegated, trained or improved — which is exactly why owners stay stuck inside the day-to-day instead of running the business.",
      fixes: [
        "Document the ten processes that produce revenue, then record walkthroughs",
        "Hire to a scorecard, not a job description, and certify before handover",
        "Move ownership to your team with weekly 1-1s on the numbers",
      ],
    },
  },
];

/* A layer only counts as a bottleneck when it scored 0 or 1 out of 3 — i.e. it
   is genuinely broken. A layer scoring 2 or 3 is holding, so naming it a
   bottleneck would be a false diagnosis. */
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
}

export interface AuditResult {
  overall: number;
  health: { label: string; tone: string };
  /** True only when a layer scored 0–1/3. False means nothing is broken. */
  hasBottleneck: boolean;
  /** The thinnest layer — the bottleneck when one exists, otherwise the layer
      to watch and scale first. Always populated so downstream copy has a focus. */
  bottleneckId: string;
  bottleneckLabel: string;
  bottleneckTitle: string;
  bottleneckWhy: string;
  /** Where in the install and run cycle this layer gets built. */
  bottleneckPhase: string;
  fixes: string[];
  secondaryLabels: string[];
  answers: Record<string, number>;
  answerLabels: Record<string, string>;
  scored: AuditScoredLayer[];
}

/* When nothing is broken, the next move is capacity, not repair. */
export const SCALE_TITLE = "No critical bottleneck — your machine is holding";
export const SCALE_WHY =
  "Every layer scored solid or better, so the constraint isn't a broken system — it's capacity. The next win comes from scaling the thinnest layer and adding capacity, not from rebuilding what already works.";

export const SCALE_MOVES = [
  "Set the ceiling: name the one number that caps growth next and put a target on it",
  "Add capacity where the machine is thinnest — people, budget or automation, in that order",
  "Move ownership fully to your team with weekly 1-1s on the numbers",
];

export const computeAuditResult = (
  answers: Record<string, number>,
): AuditResult => {
  const scored: AuditScoredLayer[] = AUDIT_LAYERS.map((layer) => {
    const score = answers[layer.id] ?? 0;
    return {
      id: layer.id,
      label: layer.label,
      icon: layer.icon,
      score,
      pct: Math.round((score / 3) * 100),
      phase: PROGRAM_PHASES[layer.phase],
    };
  });

  const overall = Math.round(
    (scored.reduce((sum, s) => sum + s.score, 0) / (AUDIT_LAYERS.length * 3)) *
      100,
  );
  const ranked = [...scored].sort((a, b) => a.score - b.score);
  const thinnest = ranked[0];
  const bottleneckLayer =
    AUDIT_LAYERS.find((l) => l.id === thinnest.id) ?? AUDIT_LAYERS[0];

  // Only a genuinely broken layer is a bottleneck.
  const hasBottleneck = thinnest.score <= BOTTLENECK_MAX_SCORE;

  const secondaryLabels = hasBottleneck
    ? ranked
        .slice(1)
        .filter((s) => s.score <= BOTTLENECK_MAX_SCORE)
        .map((s) => s.label)
    : [];

  const answerLabels: Record<string, string> = {};
  for (const layer of AUDIT_LAYERS) {
    const score = answers[layer.id];
    if (score === undefined) continue;
    answerLabels[layer.label] =
      layer.options.find((o) => o.score === score)?.label ?? `${score}/3`;
  }

  return {
    overall,
    health: healthLabel(overall),
    hasBottleneck,
    bottleneckId: bottleneckLayer.id,
    bottleneckLabel: bottleneckLayer.label,
    bottleneckTitle: hasBottleneck
      ? bottleneckLayer.bottleneck.title
      : SCALE_TITLE,
    bottleneckWhy: hasBottleneck ? bottleneckLayer.bottleneck.why : SCALE_WHY,
    bottleneckPhase: PROGRAM_PHASES[bottleneckLayer.phase],
    fixes: hasBottleneck ? bottleneckLayer.bottleneck.fixes : SCALE_MOVES,
    secondaryLabels,
    answers: { ...answers },
    answerLabels,
    scored,
  };
};

/* Shared copy helpers so every surface describes the result the same way. */
export const auditFocusLine = (audit: AuditResult): string =>
  audit.hasBottleneck
    ? `${audit.bottleneckLabel} — ${audit.bottleneckTitle}`
    : `No critical bottleneck — thinnest layer: ${audit.bottleneckLabel}`;

export const auditFocusShort = (audit: AuditResult): string =>
  audit.hasBottleneck
    ? `${audit.bottleneckLabel} bottleneck`
    : `${audit.bottleneckLabel} (thinnest layer)`;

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
