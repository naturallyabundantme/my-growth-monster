import { auditFocusLine, type AuditResult } from "@/lib/growthAudit";

/* ------------------------------------------------------------------ */
/* 1. "I'm interested in" — options built from the audit result        */
/* ------------------------------------------------------------------ */

export interface InterestOption {
  value: string;
  hint: string;
}

export const DEFAULT_INTEREST_OPTIONS: InterestOption[] = [
  {
    value: "Core — Click-to-Close Managed System",
    hint: "A$2,997/mo for months 1–3, no lock-in. Then A$1,997/mo on a 12-month commitment, then month to month.",
  },
  {
    value: "Core + Advanced Strategy add-on",
    hint: "From +A$1,000/mo — a 1-1 growth session with your operations manager on strategy, implementation performance and leadership skills.",
  },
  {
    value: "Core + Lead-Flow add-on",
    hint: "+A$2,000/mo once follow-up is fixed — ads inside the system, creative and retargeting, spend separate.",
  },
  {
    value: "Software only — Growth Monster App",
    hint: "A$167/mo with account setup and a custom website, or A$197/mo with a monthly group coaching session.",
  },
  {
    value: "Not sure yet — walk me through it",
    hint: "We'll recommend the right option from your audit in the session.",
  },
];

export const buildInterestOptions = (
  audit: AuditResult | null,
): InterestOption[] => {
  if (!audit) return DEFAULT_INTEREST_OPTIONS;

  const options: InterestOption[] = [];

  if (audit.hasBottleneck) {
    options.push({
      value: `Start with my bottleneck — ${audit.bottleneckLabel}`,
      hint: `Recommended from your audit: ${audit.bottleneckTitle}`,
    });

    if (audit.secondaryLabels.length > 0) {
      options.push({
        value: `Fix my secondary constraints — ${audit.secondaryLabels
          .slice(0, 2)
          .join(" + ")}`,
        hint: "The next layers your audit flagged as constraining growth.",
      });
    }
  } else {
    // Nothing is broken — the audit points at capacity, not repair.
    options.push({
      value: `Scale what's working — ${audit.bottleneckLabel} is my thinnest layer`,
      hint: `Your audit found no critical bottleneck (${audit.overall}/100). The next move is capacity, starting with ${audit.bottleneckLabel.toLowerCase()}.`,
    });
  }

  options.push(
    {
      value: "Core — Click-to-Close Managed System",
      hint: "Install months 1–3 at A$2,997/mo with no lock-in, then A$1,997/mo.",
    },
    {
      value: "Core + Advanced Strategy add-on",
      hint: "From +A$1,000/mo — a 1-1 growth session with your operations manager on strategy, implementation performance and leadership skills.",
    },
    {
      value: "Core + Lead-Flow add-on",
      hint: "+A$2,000/mo once follow-up is fixed — ads inside the system, spend separate.",
    },
    {
      value: "Software only — Growth Monster App",
      hint: "A$167/mo with account setup and a custom website, or A$197/mo with a monthly group coaching session.",
    },
    {
      value: "Not sure yet — walk me through it",
      hint: "We'll recommend the right option from your audit in the session.",
    },
  );

  return options;
};

/* ------------------------------------------------------------------ */
/* 2. C — Clarify the pain                                             */
/* ------------------------------------------------------------------ */

export const PAIN_DURATION_OPTIONS = [
  "Under 3 months",
  "3–6 months",
  "6–12 months",
  "Over a year",
];

export const TRIED_OPTIONS = [
  "An agency",
  "An in-house hire",
  "DIY / owner-led",
  "Courses & coaching",
  "Software & tools",
  "Nothing yet",
];

/* ------------------------------------------------------------------ */
/* 3. L — Label the pain                                               */
/* ------------------------------------------------------------------ */

export interface PainLabel {
  label: string;
  meaning: string;
}

const BOTTLENECK_PAIN_LABEL: Record<string, PainLabel> = {
  data: {
    label:
      "You're not short on leads. You're short on proof of what's working.",
    meaning:
      "So every budget decision is a guess, and every good month is hard to repeat.",
  },
  acquisition: {
    label:
      "You don't have a marketing problem. You have a predictability problem.",
    meaning:
      "Revenue arrives by luck, which means you can't hire, plan or promise anything with confidence.",
  },
  conversion: {
    label: "You're paying to create demand, then losing it at the door.",
    meaning:
      "The leads exist. Speed, follow-up and the booking flow are where the money leaks.",
  },
  crm: {
    label: "Your pipeline isn't a system. It's a memory test.",
    meaning:
      "Deals move when someone remembers, so growth stalls the moment one person is busy.",
  },
  ai: {
    label: "You're not short on effort. You're short on a ranked queue.",
    meaning:
      "Everything feels urgent, so the highest-revenue fix never gets finished.",
  },
  team: {
    label: "Your business doesn't have a growth team. It has you.",
    meaning:
      "Nothing is documented or owned, so growth can't happen without you in the room.",
  },
};

const FALLBACK_PAIN_LABEL: PainLabel = {
  label: "You're not short on effort. You're short on a system.",
  meaning:
    "The work is happening, but it isn't connected — so the same problems keep coming back.",
};

const SCALE_PAIN_LABEL: PainLabel = {
  label: "You're not broken — you're capped.",
  meaning:
    "Nothing in the machine is failing, so the next gain comes from capacity and leverage, not from fixing a leak.",
};

export const buildPainLabel = (
  audit: AuditResult | null,
  painTarget: string,
): PainLabel => {
  const resolved = !audit
    ? FALLBACK_PAIN_LABEL
    : audit.hasBottleneck
      ? (BOTTLENECK_PAIN_LABEL[audit.bottleneckId] ?? FALLBACK_PAIN_LABEL)
      : SCALE_PAIN_LABEL;

  const target = painTarget.trim().replace(/\.$/, "");
  if (!target) return resolved;

  return {
    label: resolved.label,
    meaning: `${resolved.meaning} The number it's showing up in: ${target}.`,
  };
};

/* ------------------------------------------------------------------ */
/* 4. O — Overview: what is happening & what has happened              */
/* ------------------------------------------------------------------ */

export const ROOT_CAUSE_OPTIONS = [
  "No system — it's all ad hoc",
  "The wrong team, or no team",
  "The offer or the market",
  "Too many priorities, nothing finished",
  "It all runs through me",
];

/* ------------------------------------------------------------------ */
/* 5. S — Sell: 3 points, each with an epiphany bridge story           */
/* ------------------------------------------------------------------ */

export interface OpportunityPoint {
  id: string;
  headline: string;
  promise: string;
  bridge: { before: string; turn: string; after: string };
}

const DEFAULT_OPPORTUNITY: OpportunityPoint[] = [
  {
    id: "system",
    headline: "One connected system instead of six loose tactics.",
    promise:
      "Data, acquisition, follow-up, pipeline, agents and SOPs built as one machine that feeds itself.",
    bridge: {
      before: "Most owners believe the next tactic is the answer.",
      turn: "Then they add a funnel, a channel and a tool, and the business gets busier without getting bigger.",
      after:
        "Growth compounds when the layers are connected — one machine, not six projects.",
    },
  },
  {
    id: "numbers",
    headline: "Decisions made on numbers, not instinct.",
    promise:
      "Five numbers reviewed weekly, with every fix ranked by revenue impact before it starts.",
    bridge: {
      before: "I used to think prioritising was something you do in your head.",
      turn: "Then the loudest problem won every week and the biggest one never got touched.",
      after:
        "A ranked queue turns effort into compounding — same team, different order, different year.",
    },
  },
  {
    id: "team",
    headline: "A team that runs it, so you don't have to.",
    promise:
      "Hired to a scorecard, trained to a standard, with weekly 1-1s on the numbers — you don't need to attend.",
    bridge: {
      before: "You assume you'll always be the one holding it together.",
      turn: "Then you realise the business has been scaling your hours, not your output.",
      after:
        "When your team owns the machine, growth stops costing you your calendar.",
    },
  },
];

const OPPORTUNITY: Record<string, OpportunityPoint[]> = {
  data: [
    {
      id: "attribution",
      headline: "You'll know which dollar bought which customer.",
      promise:
        "Every lead traced to the ad, page or post that created it — so budget decisions stop being guesses.",
      bridge: {
        before: "Most owners believe a slow month means they need more leads.",
        turn: "Then they spend another $10k and the pipeline looks identical, because nobody can tell which half of the spend worked.",
        after:
          "Once every lead carries its source, the same budget produces more booked calls — you just stop funding what doesn't work.",
      },
    },
    {
      id: "dashboard",
      headline: "Five numbers replace a dozen opinions.",
      promise:
        "Cost per booked call, cost per closed deal, show rate, close rate and revenue per lead — reviewed every Monday.",
      bridge: {
        before: "I used to think reporting was admin work.",
        turn: "Then a client showed me two months of 'great' campaigns that were quietly losing money on the last click.",
        after:
          "Reporting isn't admin — it's the steering wheel. Five numbers on a Monday is all it takes to steer.",
      },
    },
    {
      id: "team-numbers",
      headline: "Your team reads the dials, not you.",
      promise:
        "Attribution, reporting and the weekly review documented and handed over, with 1-1s on the numbers.",
      bridge: {
        before: "You assume you'll always be the one reading the dashboard.",
        turn: "Then you take two weeks off and the review quietly stops happening.",
        after:
          "When the review belongs to your team, the machine keeps steering itself while you're out of the room.",
      },
    },
  ],
  acquisition: [
    {
      id: "offer",
      headline: "One offer that sells, instead of five that almost do.",
      promise:
        "A single proven offer with the promise, proof and risk reversal that makes your market say yes.",
      bridge: {
        before: "More offers feels safer — something for everyone.",
        turn: "Then the market sees five half-built offers and buys none of them.",
        after:
          "One sharp offer, tested against three competitors, outsells the whole menu.",
      },
    },
    {
      id: "channel",
      headline: "A channel you can turn up like a tap.",
      promise:
        "One primary channel with a target cost per qualified conversation, so spend becomes a dial instead of a gamble.",
      bridge: {
        before: "Everyone says diversify — be everywhere.",
        turn: "Then the budget spreads across four channels and none of them gets enough to work.",
        after:
          "One channel proven to a number is what lets you add the second one safely.",
      },
    },
    {
      id: "creative",
      headline: "Creative tested weekly by your team.",
      promise:
        "Angles, hooks and landing pages tested on a weekly cadence, with the winners documented.",
      bridge: {
        before: "Creative is a talent you either have or you don't.",
        turn: "Then the same team produces a winner by accident and can't repeat it.",
        after:
          "Testing is a process: three angles a week, one winner, written down — repeatable without a genius.",
      },
    },
  ],
  conversion: [
    {
      id: "speed",
      headline: "Every lead hears from you in under 60 seconds.",
      promise:
        "Automated first contact by SMS, email and a task the moment a lead arrives.",
      bridge: {
        before: "Speed feels like a nice-to-have — the lead will wait.",
        turn: "Then the same lead buys from whoever replied first, and it isn't you.",
        after:
          "The first reply wins the conversation. Sixty seconds is the cheapest growth lever you own.",
      },
    },
    {
      id: "follow-up",
      headline: "Seven touches that run without anyone remembering.",
      promise:
        "A follow-up sequence across SMS, email and calls that keeps going until the lead says yes or no.",
      bridge: {
        before: "Follow-up is a discipline you expect the team to have.",
        turn: "Then a busy Tuesday quietly drops forty leads that were one call from booking.",
        after:
          "When the sequence is automated, follow-up stops depending on mood — and the pipeline stops leaking.",
      },
    },
    {
      id: "show-rate",
      headline: "Show rate becomes a number your team owns.",
      promise:
        "Reminder sequences, rescheduling flows and a weekly show-rate review.",
      bridge: {
        before: "You count leads, because leads feel like progress.",
        turn: "Then 60 leads become 12 conversations and nobody knows where the other 48 went.",
        after:
          "Counting show rate instead of lead count is how the same spend doubles the conversations.",
      },
    },
  ],
  crm: [
    {
      id: "next-step",
      headline: "Every deal has a next step, in the system.",
      promise:
        "Pipeline stages with exit criteria and an automatic task on every deal.",
      bridge: {
        before: "A pipeline is a list of names you're hoping to close.",
        turn: "Then the list grows while the deals inside it go quiet for three weeks.",
        after:
          "A stage with a definition and a task can't go quiet — the system asks for the next step.",
      },
    },
    {
      id: "handoffs",
      headline: "Handoffs happen without anyone chasing.",
      promise:
        "Automated stage movement, owner assignment and internal notifications.",
      bridge: {
        before: "You assume handoffs need a meeting or a nudge.",
        turn: "Then every handoff becomes a message someone forgets to send.",
        after:
          "Automated handoffs remove the gap where deals die — and remove you as the router.",
      },
    },
    {
      id: "survives",
      headline: "The pipeline survives anyone leaving.",
      promise:
        "Documented ownership, recorded walkthroughs and a CRM that is the only place a deal lives.",
      bridge: {
        before:
          "You believe the pipeline is safe because your best person runs it.",
        turn: "Then they take a holiday, or a better offer, and the forecast collapses.",
        after:
          "When the pipeline lives in the system, losing a person costs you a seat — not the quarter.",
      },
    },
  ],
  ai: [
    {
      id: "queue",
      headline: "A ranked queue instead of a loud to-do list.",
      promise:
        "Every candidate fix scored by revenue impact, so the week starts with the one that matters.",
      bridge: {
        before: "Prioritising feels like something you do in your head.",
        turn: "Then the loudest problem wins every week and the biggest one never gets touched.",
        after:
          "A ranked queue turns effort into compounding — same team, different order, different year.",
      },
    },
    {
      id: "agents",
      headline: "Agents do the follow-up and reporting work.",
      promise:
        "AI agents handle qualification, follow-up nudges and the weekly summary your team reviews.",
      bridge: {
        before: "AI sounds like a project you don't have time for.",
        turn: "Then the team spends 40% of the week on work a machine should do.",
        after:
          "Agents take the repeatable work, your team takes the judgement calls — capacity without headcount.",
      },
    },
    {
      id: "review",
      headline: "Monday reviews that decide the week in 30 minutes.",
      promise:
        "One dashboard, five numbers, a fixed agenda and decisions logged.",
      bridge: {
        before: "Reviews feel like reporting to yourself.",
        turn: "Then the meeting turns into a status update and no decision gets made.",
        after:
          "A review that ends in three decisions is the difference between a busy team and a moving one.",
      },
    },
  ],
  team: [
    {
      id: "first-hire",
      headline: "Your first hire is obvious — and scorecarded.",
      promise:
        "A role scorecard, a hiring sequence and a certified ramp plan for the first growth hire.",
      bridge: {
        before: "Hiring feels like a gamble on a CV.",
        turn: "Then three months later you're managing someone into a job nobody defined.",
        after:
          "Hiring to a scorecard shortens the ramp by months — you're measuring outcomes, not vibes.",
      },
    },
    {
      id: "sops",
      headline: "Ten processes documented, recorded, certified.",
      promise:
        "The ten processes that produce revenue, written down, recorded and trained to a standard.",
      bridge: {
        before: "Documentation is the thing you'll do when it's quiet.",
        turn: "Then the quiet never comes and everything lives in one person's head.",
        after:
          "Documented processes are what let you delegate without losing quality — the machine's memory.",
      },
    },
    {
      id: "ownership",
      headline: "Your team runs the machine; you run the business.",
      promise:
        "Ownership moved to your team with weekly 1-1s on the numbers — you don't need to attend.",
      bridge: {
        before:
          "You assume you'll always be the bottleneck in your own business.",
        turn: "Then you realise the business has been scaling your hours, not your output.",
        after:
          "When your team owns the machine, growth stops costing you your calendar.",
      },
    },
  ],
};

export const buildOpportunityPoints = (
  audit: AuditResult | null,
): OpportunityPoint[] => {
  // With no bottleneck the pitch is capacity and leverage, not repair.
  if (!audit || !audit.hasBottleneck) return DEFAULT_OPPORTUNITY;
  return OPPORTUNITY[audit.bottleneckId] ?? DEFAULT_OPPORTUNITY;
};

/* ------------------------------------------------------------------ */
/* 6. E — Explain away concerns                                        */
/* ------------------------------------------------------------------ */

export interface Concern {
  id: string;
  label: string;
  answer: string;
}

export const CONCERNS: Concern[] = [
  {
    id: "cost",
    label: "It's a big commitment right now",
    answer:
      "The core system is A$2,997/mo for the first three months while we install it — no lock-in, change your mind anytime. From month 4 it's A$1,997/mo on a 12-month growth management commitment, then month to month with 30 days' notice. That's less than a full-time growth hire, and you own the system at the end. If your bottleneck is costing more per month than that, the maths is on your side, and we show you that number in the session before you decide anything.",
  },
  {
    id: "team",
    label: "We don't have the team or the time",
    answer:
      "You don't need a growth team before we start. Months 1–3 we install the system and teach your people to run everything, with teaching capped at 2 hours a month. If you need help hiring, certifying and handing over to a team, that's our separate Team Development & Handover add-on — contact us for details.",
  },
  {
    id: "agency",
    label: "We've been burned by agencies before",
    answer:
      "Fair. Agencies rent you execution and keep the system. We install it inside your accounts, document everything and teach your team to run it. The first three months are no lock-in — if you left after month three, the system is still yours and still running.",
  },
  {
    id: "timing",
    label: "We're not ready — maybe next quarter",
    answer:
      "The cost of waiting is the bottleneck compounding. But if the timing genuinely isn't right, the audit is still yours — take the fix-first list and run it yourself. We'd rather you move the number than sign something you're not ready for.",
  },
  {
    id: "tech",
    label: "AI and automation feels risky",
    answer:
      "Every automation we build is documented and reversible, and it lives in tools you own. Nothing goes live without a human sign-off in the loop, and your team is trained to run and change it.",
  },
];

/* ------------------------------------------------------------------ */
/* 7. R — Reinforce their decision                                     */
/* ------------------------------------------------------------------ */

export const REINFORCEMENT = {
  headline: "You've already done the hard part.",
  body: "Most owners skip diagnosis and jump straight to another tactic. You just named the bottleneck, the history behind it and the outcome you want. That's the difference between buying activity and building a machine.",
  bullets: [
    "Your audit, answers and research brief go to the agents first",
    "A strategist QC/QA's the findings before anything reaches you",
    "You walk into the session with the data already on the table",
  ],
};

/* ------------------------------------------------------------------ */
/* 8. CRM summary                                                      */
/* ------------------------------------------------------------------ */

export interface CloserAnswers {
  interest: string;
  painTarget: string;
  painDuration: string;
  tried: string[];
  painLabel: string;
  painLabelReaction: string;
  situationNow: string;
  historyContext: string;
  rootCause: string;
  priority: string;
  concern: string;
}

export const buildCloserSummary = (
  answers: CloserAnswers,
  audit: AuditResult | null,
): string => {
  const orEmpty = (v: string) => (v.trim() ? v.trim() : "Not answered");

  return [
    "GROWTH MONSTER — CLOSER SALES SURVEY",
    `Interest: ${answers.interest}`,
    audit
      ? `Audit: ${audit.overall}/100 · ${audit.health.label} · ${auditFocusLine(audit)}`
      : "Audit: not taken",
    "",
    "C — CLARIFY PAIN",
    `Pain target: ${orEmpty(answers.painTarget)}`,
    `Stuck for: ${orEmpty(answers.painDuration)}`,
    `Already tried: ${
      answers.tried.length ? answers.tried.join(", ") : "Not answered"
    }`,
    "",
    "L — LABEL PAIN",
    `Label: ${answers.painLabel}`,
    `Reaction: ${orEmpty(answers.painLabelReaction)}`,
    "",
    "O — OVERVIEW",
    `Happening now: ${orEmpty(answers.situationNow)}`,
    `What has happened: ${orEmpty(answers.historyContext)}`,
    `Why they think they're here: ${orEmpty(answers.rootCause)}`,
    "",
    "S — OPPORTUNITY",
    `Priority: ${orEmpty(answers.priority)}`,
    "",
    "E — CONCERNS",
    `Biggest concern: ${orEmpty(answers.concern)}`,
  ].join("\n");
};
