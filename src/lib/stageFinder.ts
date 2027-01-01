/**
 * Stage finder — where the owner actually is on the ladder, and the pains they
 * feel there, found BEFORE anything is recommended.
 *
 * The free self-audit runs these questions first, then the Theory of
 * Constraints numbers check. Only after both does it recommend a rung, and
 * every rung here mirrors src/lib/offer.ts — no price, term or inclusion is
 * invented in this file.
 *
 * The setup answer anchors the stage. The pain and team answers never sell up:
 * they only decide what to fix first and which add-on fits.
 */

export type StageId =
  "0a" | "01" | "02" | "03" | "3a" | "3b" | "04" | "05" | "06";

export interface StageRung {
  id: StageId;
  step: string;
  name: string;
  price: string;
  /** What this rung is for, in the owner's words. */
  fits: string;
  ctaLabel: string;
  href: string;
}

export const STAGE_RUNGS: Record<StageId, StageRung> = {
  "0a": {
    id: "0a",
    step: "0a",
    name: "Starter software",
    price: "A$7/mo or A$27/mo",
    fits: "One place for enquiries and follow-up, before you're ready to pay for a full system. What each plan includes is confirmed at sign-up.",
    ctaLabel: "See the starter plans",
    href: "/#offer",
  },
  "01": {
    id: "01",
    step: "01",
    name: "Growth Monster App",
    price: "A$167/mo · 30-day trial",
    fits: "The app set up properly, with custom onboarding, a website and support behind you. You or your team run it.",
    ctaLabel: "See the App",
    href: "/#offer",
  },
  "02": {
    id: "02",
    step: "02",
    name: "App + weekly group coaching",
    price: "A$197/mo · 30-day trial",
    fits: "Everything in the App, plus a weekly group call led by our manager and a monthly performance audit, so the work actually gets done.",
    ctaLabel: "See the coaching plan",
    href: "/#offer",
  },
  "03": {
    id: "03",
    step: "03",
    name: "Paid Growth Audit",
    price: "A$997 once",
    fits: "A full diagnosis of follow-up, offer, funnel and numbers, with a written plan in priority order and a findings session. Credited to Managed month 1 if you start within 30 days of the report.",
    ctaLabel: "Book the A$997 audit",
    href: "/#book-session",
  },
  "3a": {
    id: "3a",
    step: "3a",
    name: "Follow-Up Management",
    price: "A$197/week",
    fits: "One pipeline monitored and kept running, with a weekly stuck-lead check, a monthly summary and up to two small tweaks a month.",
    ctaLabel: "See Follow-Up Management",
    href: "/#offer",
  },
  "3b": {
    id: "3b",
    step: "3b",
    name: "CRO Audit & Testing",
    price: "A$197/week",
    fits: "One page or funnel audited monthly, with one prioritised test a month and results in plain numbers.",
    ctaLabel: "See CRO Audit & Testing",
    href: "/#offer",
  },
  "04": {
    id: "04",
    step: "04",
    name: "Ads Management — entry",
    price: "A$100/week · 14-day free trial",
    fits: "One campaign run properly with static images, launching only after your written approval. Ad spend is separate.",
    ctaLabel: "See Ads Management",
    href: "/#offer",
  },
  "05": {
    id: "05",
    step: "05",
    name: "Managed Growth Systems",
    price: "A$2,997/mo → A$1,997/mo",
    fits: "We audit, design and build your follow-up system in months 1–3, then manage and improve it. Strategy included, no extra staff needed.",
    ctaLabel: "See Managed Growth Systems",
    href: "/#offer",
  },
  "06": {
    id: "06",
    step: "06",
    name: "Add-ons: Ads Growth & Performance Coaching",
    price: "A$2,997/mo → A$1,997/mo each",
    fits: "Ads Growth per platform, and performance coaching and accountability per member, on top of Managed Growth Systems.",
    ctaLabel: "See the add-ons",
    href: "/#offer",
  },
};

/** Ascending commitment — ties break toward the smaller rung, never up. */
const LADDER_ORDER: StageId[] = [
  "0a",
  "01",
  "02",
  "04",
  "3a",
  "3b",
  "03",
  "05",
  "06",
];

export interface StageOption {
  id: string;
  label: string;
  /** Which rungs this answer points at, and how strongly. */
  weights: Partial<Record<StageId, number>>;
}

export interface StageQuestion {
  id: "setup" | "pain" | "team";
  tag: string;
  title: string;
  options: StageOption[];
}

export const STAGE_QUESTIONS: StageQuestion[] = [
  {
    id: "setup",
    tag: "Where you are",
    title: "What does your follow-up look like today?",
    options: [
      {
        id: "nothing",
        label: "Nothing formal — inbox, phone and a notebook",
        weights: { "0a": 10, "01": 3 },
      },
      {
        id: "software",
        label: "We have software, but nobody really runs it",
        weights: { "01": 10, "02": 3 },
      },
      {
        id: "coaching",
        label: "Software and some coaching, but things still slip",
        weights: { "02": 10, "3a": 3 },
      },
      {
        id: "system",
        label: "A system we built — and it still runs through me",
        weights: { "05": 10, "3a": 3 },
      },
    ],
  },
  {
    id: "pain",
    tag: "Your biggest pain",
    title: "What's costing you the most right now?",
    options: [
      {
        id: "cold",
        label: "Enquiries go cold before we reply",
        weights: { "05": 3, "3a": 2, "01": 1 },
      },
      {
        id: "quiet-quotes",
        label: "Quotes go quiet and nobody follows up",
        weights: { "05": 3, "3a": 3 },
      },
      {
        id: "quiet-weeks",
        label: "Quiet weeks — not enough enquiries coming in",
        weights: { "04": 3, "05": 1 },
      },
      {
        id: "holding",
        label: "I'm holding it all together and can't step away",
        weights: { "05": 3, "06": 1 },
      },
    ],
  },
  {
    id: "team",
    tag: "Who runs it",
    title: "Who runs it day to day?",
    options: [
      {
        id: "just-me",
        label: "Just me",
        weights: { "05": 2, "01": 1 },
      },
      {
        id: "untrained",
        label: "Me plus a team that hasn't been trained",
        weights: { "05": 2, "02": 2 },
      },
      {
        id: "no-accountability",
        label: "A trained team with no accountability",
        weights: { "06": 3, "02": 1 },
      },
      {
        id: "not-built",
        label: "Nobody yet — it isn't built",
        weights: { "03": 2, "05": 2 },
      },
    ],
  },
];

export interface StageMatch {
  id: StageId;
  step: string;
  name: string;
  price: string;
  fits: string;
  /** What they told us, in their own words. */
  pains: string[];
  answers: Record<string, string>;
  answerLabels: Record<string, string>;
  /** True when the top two rungs scored the same — we recommend the smaller. */
  closeCall: boolean;
  runnerUp: StageId | null;
}

/** Returns null when no stage question has been answered. */
export const findStage = (
  answers: Record<string, string>,
): StageMatch | null => {
  const chosen: { question: StageQuestion; option: StageOption }[] = [];
  for (const question of STAGE_QUESTIONS) {
    const option = question.options.find((o) => o.id === answers[question.id]);
    if (option) chosen.push({ question, option });
  }
  if (chosen.length === 0) return null;

  const scores = new Map<StageId, number>();
  for (const { option } of chosen) {
    for (const [id, weight] of Object.entries(option.weights) as [
      StageId,
      number,
    ][]) {
      scores.set(id, (scores.get(id) ?? 0) + weight);
    }
  }

  const ranked = [...scores.entries()].sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return LADDER_ORDER.indexOf(a[0]) - LADDER_ORDER.indexOf(b[0]);
  });

  const [topId, topScore] = ranked[0];
  const runnerUp = ranked[1]?.[0] ?? null;
  const rung = STAGE_RUNGS[topId];

  const answerLabels: Record<string, string> = {};
  for (const { question, option } of chosen) {
    answerLabels[question.tag] = option.label;
  }

  return {
    id: topId,
    step: rung.step,
    name: rung.name,
    price: rung.price,
    fits: rung.fits,
    pains: chosen.map(({ option }) => option.label),
    answers: { ...answers },
    answerLabels,
    closeCall: runnerUp !== null && ranked[1][1] === topScore,
    runnerUp,
  };
};

/* ------------------------------------------------------------------ */
/* The recommendation — stage first, then the numbers                  */
/* ------------------------------------------------------------------ */

export interface ConstraintSignal {
  hasBottleneck: boolean;
  bottleneckId: string;
  bottleneckLabel: string;
}

export interface StageAddOn {
  name: string;
  price: string;
  why: string;
}

export interface StageRecommendation {
  rungId: StageId;
  step: string;
  name: string;
  price: string;
  why: string;
  ctaLabel: string;
  href: string;
  /** Order of work, when the numbers or the pains say something comes first. */
  orderNote: string | null;
  addOn: StageAddOn | null;
}

/** Constraints that live inside follow-up, not inside acquisition. */
const FOLLOW_UP_LEAKS = ["booking", "show", "speed", "quality"];

const ADS_ADD_ON: StageAddOn = {
  name: "Ads Growth — creative director",
  price: "A$2,997/mo → A$1,997/mo per platform",
  why: "Your follow-up is the stage you're at, so the next limit is how many enquiries come in. Ad spend is separate.",
};

const COACHING_ADD_ON: StageAddOn = {
  name: "Performance Coaching & Accountability",
  price: "A$2,997/mo → A$1,997/mo per member",
  why: "When the right people show up and don't buy, the gap is in the sales conversation. That's a skill your team can be coached on.",
};

export const recommendSolution = (
  stage: StageMatch,
  constraint: ConstraintSignal,
): StageRecommendation => {
  let rungId = stage.id;
  let orderNote: string | null = null;
  let addOn: StageAddOn | null = null;

  const volumeIsThePain = stage.answers.pain === "quiet-weeks";
  const noAccountability = stage.answers.team === "no-accountability";
  const leak = constraint.hasBottleneck
    ? constraint.bottleneckLabel.toLowerCase()
    : null;
  const leakingFollowUp =
    constraint.hasBottleneck &&
    FOLLOW_UP_LEAKS.includes(constraint.bottleneckId);

  // A trained team with no accountability is a people problem, so the coaching
  // add-on is the rung that fits — but only when volume isn't the real pain.
  if (noAccountability && rungId === "05" && !volumeIsThePain) {
    rungId = "06";
  }

  // Close rate lives in the sales conversation, which is a coaching skill.
  if (constraint.hasBottleneck && constraint.bottleneckId === "close") {
    addOn = COACHING_ADD_ON;
  }

  // Volume is the pain: ads only make sense once follow-up holds.
  if (volumeIsThePain) {
    if ((rungId === "05" || rungId === "06") && !addOn) {
      addOn = ADS_ADD_ON;
    } else if (!addOn) {
      orderNote =
        "You named quiet weeks, but the order matters: get follow-up running first, then add the campaign. We don't sell more ads while follow-up is still leaking.";
    }
  }

  // Nothing broken: the next gain is volume, so ads are the honest add-on.
  if (
    !constraint.hasBottleneck &&
    !addOn &&
    (rungId === "05" || rungId === "02")
  ) {
    addOn = ADS_ADD_ON;
  }

  // Safety net: never sell more ads while follow-up is still leaking.
  if (rungId === "04" && leakingFollowUp) {
    rungId = "3a";
    orderNote = `Your numbers point at ${leak} first. We don't sell more ads while follow-up is still leaking — fix the bucket, then add the campaign.`;
  }

  // Untracked numbers cap everything else.
  if (constraint.hasBottleneck && constraint.bottleneckId === "tracking") {
    orderNote =
      "Nothing else gets fixed properly until you can see the numbers. Tracking five numbers a week is the first thing we install.";
  }

  const rung = STAGE_RUNGS[rungId];
  return {
    rungId,
    step: rung.step,
    name: rung.name,
    price: rung.price,
    why: rung.fits,
    ctaLabel: rung.ctaLabel,
    href: rung.href,
    orderNote,
    addOn,
  };
};
