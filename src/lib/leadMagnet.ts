// Lead magnet qualification questions.
// Each magnet asks a short set of questions so the visitor gets a personalised
// answer sheet (PDF + email) instead of a generic download.
// Answer values are pushed to the CRM through registered custom fields.

export type MagnetId =
  | "accelerator"
  | "roadmap"
  | "challenge"
  | "ad-audit"
  | "funnel-audit"
  | "intro-pricing";

export interface MagnetQuestion {
  /** Local answer key, e.g. "bottleneck". */
  id: string;
  label: string;
  options: string[];
  /** Registered CRM custom field id the answer is written to. */
  customFieldId: string;
  /** Human readable label shown in the CRM. */
  customFieldLabel: string;
}

export interface MagnetConfig {
  id: MagnetId;
  /** Used on the PDF cover and in the success panel. */
  title: string;
  subtitle: string;
  questions: MagnetQuestion[];
  /** Personalised "next 3 moves" printed in the PDF. */
  nextSteps: string[];
}

/** Registered CRM custom field ids (created for the lead magnet questions). */
export const CUSTOM_FIELD_IDS = {
  goal: "I3o2B6Qape3njF70u8en",
  bottleneck: "97DCcJdBsQ8OUp8O3YH1",
  revenue: "y8zKALr6PoQv2yPeejsq",
  adSpend: "2Rxnr0vPCZKHKrEuEsFX",
  team: "3AZRt29s2tCoJHm7LZgA",
  timeline: "a7pRa85JfmYYPWNFugIS",
} as const;

const GOAL_FIELD = {
  customFieldId: CUSTOM_FIELD_IDS.goal,
  customFieldLabel: "Primary Growth Goal",
};
const BOTTLENECK_FIELD = {
  customFieldId: CUSTOM_FIELD_IDS.bottleneck,
  customFieldLabel: "Biggest Growth Bottleneck",
};
const REVENUE_FIELD = {
  customFieldId: CUSTOM_FIELD_IDS.revenue,
  customFieldLabel: "Monthly Revenue",
};
const AD_SPEND_FIELD = {
  customFieldId: CUSTOM_FIELD_IDS.adSpend,
  customFieldLabel: "Monthly Ad Spend",
};
const TEAM_FIELD = {
  customFieldId: CUSTOM_FIELD_IDS.team,
  customFieldLabel: "Team Size",
};
const TIMELINE_FIELD = {
  customFieldId: CUSTOM_FIELD_IDS.timeline,
  customFieldLabel: "Growth Timeline",
};

export const REVENUE_OPTIONS = [
  "Under $10k / mo",
  "$10k - $50k / mo",
  "$50k - $100k / mo",
  "$100k+ / mo",
];

export const TEAM_OPTIONS = [
  "Just me",
  "2-5 people",
  "6-15 people",
  "16+ people",
];

export const LEAD_MAGNETS: Record<MagnetId, MagnetConfig> = {
  accelerator: {
    id: "accelerator",
    title: "My Growth Monster One-Pager",
    subtitle:
      "How we architect, build and staff your self-improving in-house growth machine in 6 months — then keep improving it with your team.",
    questions: [
      {
        id: "bottleneck",
        label: "What is capping your client acquisition right now?",
        options: [
          "Not enough qualified leads",
          "Leads don't convert to calls",
          "Referral-dependent, unpredictable",
          "No time to run marketing",
        ],
        ...BOTTLENECK_FIELD,
      },
      {
        id: "goal",
        label: "How many new clients do you need each month?",
        options: [
          "3-5 new clients / mo",
          "5-10 new clients / mo",
          "10-20 new clients / mo",
          "20+ new clients / mo",
        ],
        ...GOAL_FIELD,
      },
      {
        id: "revenue",
        label: "Where is the business at right now?",
        options: REVENUE_OPTIONS,
        ...REVENUE_FIELD,
      },
    ],
    nextSteps: [
      "Pick one acquisition channel and run it for 90 days — no channel hopping.",
      "Put a single booked-call offer in front of every lead, with a follow-up sequence.",
      "Track cost per booked call weekly so you know what to scale and what to kill.",
    ],
  },

  roadmap: {
    id: "roadmap",
    title: "Your 90-Day Growth Roadmap",
    subtitle:
      "A sprint-based blueprint that turns what you already know you should do into exact actions, deliverables and KPIs.",
    questions: [
      {
        id: "goal",
        label: "What has to be true at the end of your 90 days?",
        options: [
          "More qualified leads",
          "Higher close rate",
          "Better clients, higher prices",
          "Runs without me day to day",
        ],
        ...GOAL_FIELD,
      },
      {
        id: "bottleneck",
        label: "Where does growth leak today?",
        options: [
          "Lead flow",
          "Sales conversion",
          "Delivery / capacity",
          "No visibility on the numbers",
        ],
        ...BOTTLENECK_FIELD,
      },
      {
        id: "timeline",
        label: "When do you want to start the sprint?",
        options: ["Next 30 days", "Next 90 days", "Next 6 months"],
        ...TIMELINE_FIELD,
      },
    ],
    nextSteps: [
      "Write down the one number that defines success for the quarter — everything else is noise.",
      "Fix the leakiest stage first: leads, calls, shows or closes.",
      "Book a weekly 30-minute numbers review so the plan stays alive.",
    ],
  },

  challenge: {
    id: "challenge",
    title: "5-Day Client Growth Challenge — Your Answers",
    subtitle:
      "Your starting position for the challenge, plus the three moves we would make first in your business.",
    questions: [
      {
        id: "bottleneck",
        label: "What is the biggest gap in your growth machine?",
        options: [
          "Inconsistent lead flow",
          "Low-quality leads",
          "Calendar not filling",
          "No follow-up system",
        ],
        ...BOTTLENECK_FIELD,
      },
      {
        id: "team",
        label: "Who is running marketing today?",
        options: TEAM_OPTIONS,
        ...TEAM_FIELD,
      },
      {
        id: "revenue",
        label: "Current monthly revenue?",
        options: REVENUE_OPTIONS,
        ...REVENUE_FIELD,
      },
    ],
    nextSteps: [
      "Define your one ideal client profile and rewrite your offer around their #1 problem.",
      "Build a 3-step follow-up sequence for every lead that does not book on day one.",
      "Set a weekly scoreboard: leads, booked calls, shows, closes, revenue.",
    ],
  },

  "ad-audit": {
    id: "ad-audit",
    title: "Ad Performance Audit — Your Answers",
    subtitle:
      "Your paid media starting position, plus the first three decisions to make before you touch a budget.",
    questions: [
      {
        id: "bottleneck",
        label: "What is going wrong with paid ads right now?",
        options: [
          "Cost per lead too high",
          "ROAS is falling",
          "Creative fatigue",
          "Can't tell which ads work",
        ],
        ...BOTTLENECK_FIELD,
      },
      {
        id: "goal",
        label: "What would a win look like in 90 days?",
        options: [
          "Lower cost per lead",
          "More booked calls",
          "Scale spend profitably",
          "Fix tracking first",
        ],
        ...GOAL_FIELD,
      },
      {
        id: "timeline",
        label: "When do you need this fixed?",
        options: ["This week", "This month", "This quarter"],
        ...TIMELINE_FIELD,
      },
    ],
    nextSteps: [
      "Reconcile platform-reported leads against your CRM before scaling anything.",
      "Tag every ad Create, Keep, Monitor or Kill using a 3-day and 7-day cost per lead.",
      "Kill the bottom 20% of spend this week and move it to the proven winner.",
    ],
  },

  "funnel-audit": {
    id: "funnel-audit",
    title: "Funnel Performance Audit — Your Answers",
    subtitle:
      "Where your funnel is leaking, plus the three highest-revenue fixes to make first.",
    questions: [
      {
        id: "bottleneck",
        label: "Where does the funnel break down?",
        options: [
          "Clicks but no leads",
          "Leads but no calls",
          "Calls but no shows",
          "Deals but no profit",
        ],
        ...BOTTLENECK_FIELD,
      },
      {
        id: "goal",
        label: "Which stage matters most to fix?",
        options: [
          "More leads",
          "More booked calls",
          "Higher show rate",
          "Higher close rate",
        ],
        ...GOAL_FIELD,
      },
      {
        id: "team",
        label: "Who owns the funnel day to day?",
        options: TEAM_OPTIONS,
        ...TEAM_FIELD,
      },
    ],
    nextSteps: [
      "Measure every stage as a percentage of the stage before it — not as a raw number.",
      "Fix the single worst-performing stage before adding more traffic.",
      "Add a reminder sequence 24 hours and 2 hours before every booked call.",
    ],
  },

  "intro-pricing": {
    id: "intro-pricing",
    title: "Growth Monster Software — Your Answers",
    subtitle:
      "Your starting point on the software track, plus the first three things to set up inside the platform.",
    questions: [
      {
        id: "goal",
        label: "What are you trying to achieve first?",
        options: [
          "Get my first clients",
          "Replace my day-job income",
          "Scale past $10k / mo",
          "Systemise my agency",
        ],
        ...GOAL_FIELD,
      },
      {
        id: "team",
        label: "Who is on the team?",
        options: TEAM_OPTIONS,
        ...TEAM_FIELD,
      },
      {
        id: "timeline",
        label: "How fast do you want to move?",
        options: ["This month", "Next 90 days", "Just exploring"],
        ...TIMELINE_FIELD,
      },
    ],
    nextSteps: [
      "Load your offer and one lead magnet into the platform before you drive any traffic.",
      "Connect your calendar and turn on the reminder sequence on day one.",
      "Book your monthly accountability call and bring your numbers, not opinions.",
    ],
  },
};

export const isAnswersComplete = (
  questions: MagnetQuestion[],
  answers: Record<string, string>,
): boolean => questions.every((q) => (answers[q.id] || "").trim().length > 0);

export const buildAnswerCustomFields = (
  questions: MagnetQuestion[],
  answers: Record<string, string>,
): Record<string, { value: string; label: string }> => {
  const out: Record<string, { value: string; label: string }> = {};
  for (const q of questions) {
    const value = (answers[q.id] || "").trim();
    if (value) {
      out[q.customFieldId] = { value, label: q.customFieldLabel };
    }
  }
  return out;
};
