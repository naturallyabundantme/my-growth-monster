import { auditFocusLine, type AuditResult } from "@/lib/growthAudit";

// Turns an audit result into the pre-session research brief the Growth Monster
// agents run, the QC/QA checklist a strategist signs off on, and the agenda for
// the live relationship-building session.

export interface ResearchTask {
  title: string;
  detail: string;
}

export interface ResearchBrief {
  generatedAt: string;
  headline: string;
  scoreLine: string;
  /** Where they are on the ladder, from the stage questions. */
  stageLine: string;
  /** The rung that fits their stage, adjusted by the numbers. */
  recommendationLine: string;
  bottleneckLabel: string;
  bottleneckTitle: string;
  bottleneckWhy: string;
  secondary: string[];
  researchTasks: ResearchTask[];
  marketChecks: string[];
  hypotheses: string[];
  agenda: { time: string; item: string }[];
  qcChecklist: string[];
  crmSummary: string;
  bookingNotes: string;
}

interface Playbook {
  researchTasks: ResearchTask[];
  marketChecks: string[];
  hypotheses: string[];
}

const PLAYBOOK: Record<string, Playbook> = {
  data: {
    researchTasks: [
      {
        title: "Attribution teardown",
        detail:
          "Trace every lead path from ad or post to CRM record and flag exactly where attribution breaks.",
      },
      {
        title: "Cost-per-booked-call benchmark",
        detail:
          "Pull category benchmarks for cost per lead and cost per booked call so the gap is a number, not an opinion.",
      },
      {
        title: "Existing tracking stack review",
        detail:
          "Inventory the pixels, call tracking and CRM source fields already in place before recommending anything new.",
      },
    ],
    marketChecks: [
      "Which channels your three closest competitors actually spend on",
      "Category benchmarks for cost per lead vs cost per booked call",
      "Attribution setups common in your industry and where they leak",
    ],
    hypotheses: [
      "Revenue is being lost to unattributed spend, not to lead volume",
      "One channel is carrying the business while others quietly waste budget",
    ],
  },
  acquisition: {
    researchTasks: [
      {
        title: "Offer teardown",
        detail:
          "Compare your core offer against the three strongest offers in your market — promise, proof, risk reversal and price framing.",
      },
      {
        title: "Channel and creative scan",
        detail:
          "Map which channels and creative angles your competitors run, and which angles are saturated versus open.",
      },
      {
        title: "Demand and keyword pull",
        detail:
          "Size the search and social demand around your offer so we know whether the ceiling is reach or conversion.",
      },
    ],
    marketChecks: [
      "Competitor offers, guarantees and lead magnets currently live",
      "Ad angles and hooks running in your category right now",
      "Search demand and seasonality for your primary service",
    ],
    hypotheses: [
      "The offer is the constraint, not the channel",
      "One proven offer on one channel beats five offers spread thin",
    ],
  },
  conversion: {
    researchTasks: [
      {
        title: "Speed-to-lead benchmark",
        detail:
          "Benchmark your first-response time against the category and quantify the revenue sitting in the delay.",
      },
      {
        title: "Follow-up sequence teardown",
        detail:
          "Audit the number of touches, channels and timing in your current follow-up and compare to what converts.",
      },
      {
        title: "Booking flow friction review",
        detail:
          "Walk your own booking path end to end and list every step where a ready buyer can drop out.",
      },
    ],
    marketChecks: [
      "Typical speed-to-lead and show-rate benchmarks for your category",
      "Follow-up cadences used by the fastest operators in your market",
      "Booking and intake flows competitors use",
    ],
    hypotheses: [
      "Leads are being bought and then lost to slow first contact",
      "Show rate, not lead count, is the cheapest number to move",
    ],
  },
  crm: {
    researchTasks: [
      {
        title: "Pipeline stage audit",
        detail:
          "Check that every stage has an exit criterion and that no deal can stall without a task attached.",
      },
      {
        title: "Handoff and ownership map",
        detail:
          "Document who owns each stage today and where the pipeline depends on one person remembering.",
      },
      {
        title: "CRM hygiene and automation check",
        detail:
          "Find the manual steps that could be automated and the fields nobody fills in.",
      },
    ],
    marketChecks: [
      "Pipeline structures used by comparable sales teams",
      "Automation patterns that remove handoffs entirely",
      "Reporting views that show velocity rather than activity",
    ],
    hypotheses: [
      "Deals are lost to process gaps, not to price",
      "The pipeline cannot survive one person leaving today",
    ],
  },
  ai: {
    researchTasks: [
      {
        title: "Reporting cadence review",
        detail:
          "Define the five numbers that decide next week's work and how they get reviewed every Monday.",
      },
      {
        title: "Agent opportunity map",
        detail:
          "Identify which repeatable work — qualification, follow-up, summaries — an agent should own first.",
      },
      {
        title: "Prioritisation model",
        detail:
          "Rank every candidate fix by revenue impact so effort stops spreading thin.",
      },
    ],
    marketChecks: [
      "Which metrics operators in your category review weekly",
      "Where AI agents are already doing qualification and follow-up",
      "Benchmark reporting cadence for teams your size",
    ],
    hypotheses: [
      "The team is busy, not focused — the fix is a ranked queue",
      "Decisions are made on instinct where a dashboard already exists",
    ],
  },
  team: {
    researchTasks: [
      {
        title: "Role scorecard draft",
        detail:
          "Draft the scorecard for the first hire — outcomes, competencies and how performance gets measured.",
      },
      {
        title: "SOP gap list",
        detail:
          "List the ten revenue-producing processes and mark which are undocumented or live only in someone's head.",
      },
      {
        title: "Training path outline",
        detail:
          "Map the certification path so a new hire can run the machine without you in the room.",
      },
    ],
    marketChecks: [
      "Salary and contractor ranges for the roles you need first",
      "How comparable teams structure growth ownership",
      "Onboarding timelines for in-house growth hires",
    ],
    hypotheses: [
      "The machine depends on the owner, which caps everything else",
      "Hiring to a scorecard shortens the ramp by months",
    ],
  },
};

// Used when the audit finds no critical bottleneck: the research shifts from
// repair to capacity, which is the Month 05–06 work in the program.
const SCALE_PLAYBOOK: Playbook = {
  researchTasks: [
    {
      title: "Ceiling analysis",
      detail:
        "Model what breaks first if volume doubles — people, budget, tooling or fulfilment — and quantify the headroom left in each.",
    },
    {
      title: "Top-quartile benchmark",
      detail:
        "Compare your numbers against the top quartile in your category so the next target is a real number, not a feeling.",
    },
    {
      title: "Capacity and leverage map",
      detail:
        "Identify the repeatable work an agent or a new hire should own first, and the cost of each option.",
    },
  ],
  marketChecks: [
    "What top-quartile operators in your category spend and produce per month",
    "Where comparable teams add capacity first — people, media or automation",
    "Benchmarks for the thinnest layer your audit flagged",
  ],
  hypotheses: [
    "Nothing is broken — the constraint is capacity, not execution",
    "The same machine with more capacity compounds faster than a rebuild",
  ],
};

const AGENDA = [
  {
    time: "0–10 min",
    item: "Relationship first — your business, your goals, what's actually keeping you up at night.",
  },
  {
    time: "10–25 min",
    item: "Bottleneck walkthrough — we confirm the constraint your audit flagged and pressure-test it with you.",
  },
  {
    time: "25–40 min",
    item: "Research findings — market, competitor and benchmark data the agents pulled, with sources.",
  },
  {
    time: "40–50 min",
    item: "Fix-first plan — the ranked moves, the install map and the team we'd teach to run it.",
  },
  {
    time: "50–60 min",
    item: "Next step — hiring sequence, timeline and what happens in week one.",
  },
];

const QC_CHECKLIST = [
  "Every number in the brief traced back to a source",
  "Bottleneck confirmed against the audit answers, not assumed",
  "Recommendations ranked by revenue impact, not by ease",
  "Nothing recommended that you already run today",
  "Brief reviewed by a second strategist before the session",
];

const formatDate = (d: Date) =>
  d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export const buildResearchBrief = (
  audit: AuditResult,
  context: { company?: string; website?: string; track?: string } = {},
): ResearchBrief => {
  // A broken layer gets its repair playbook; a healthy machine gets the
  // capacity playbook for its thinnest layer.
  const playbook = audit.hasBottleneck
    ? (PLAYBOOK[audit.playbookKey] ?? PLAYBOOK.data)
    : SCALE_PLAYBOOK;
  const now = new Date();
  const company = context.company?.trim() || "Not provided";
  const website = context.website?.trim() || "Not provided";
  const track = context.track?.trim() || "Not specified";

  const headline = audit.hasBottleneck
    ? `Pre-session research brief — ${audit.bottleneckLabel} bottleneck`
    : `Pre-session research brief — scaling ${audit.bottleneckLabel}`;
  const scoreLine = `${audit.overall}/100 · ${audit.health.label}`;
  const moveLabel = audit.hasBottleneck ? "Fix first" : "Next move";

  // Stage first: the agents research the rung that fits, not the biggest one.
  const stageLine = audit.stage
    ? `Stage ${audit.stage.step} — ${audit.stage.name} (${audit.stage.price})`
    : "Not captured";
  const recommendationLine = audit.recommendation
    ? `${audit.recommendation.name} — ${audit.recommendation.price}`
    : "Not captured";

  const crmSummary = [
    "GROWTH MONSTER — PRE-SESSION RESEARCH BRIEF",
    `Generated: ${formatDate(now)}`,
    `Company: ${company}`,
    `Website: ${website}`,
    `Track interest: ${track}`,
    `Growth stage: ${stageLine}`,
    `Recommended rung: ${recommendationLine}`,
    `Audit score: ${scoreLine}`,
    `Diagnosis: ${auditFocusLine(audit)}`,
    `Why: ${audit.bottleneckWhy}`,
    `Program phase: ${audit.bottleneckPhase}`,
    `Secondary constraints: ${
      audit.secondaryLabels.length ? audit.secondaryLabels.join(", ") : "None"
    }`,
    `${moveLabel}: ${audit.fixes[0]}`,
    "",
    "AGENT RESEARCH QUEUE",
    ...playbook.researchTasks.map(
      (t, i) => `${i + 1}. ${t.title} — ${t.detail}`,
    ),
    "",
    "MARKET CHECKS",
    ...playbook.marketChecks.map((m) => `- ${m}`),
    "",
    "HYPOTHESES TO TEST",
    ...playbook.hypotheses.map((h) => `- ${h}`),
    "",
    "QC / QA BEFORE THE SESSION",
    ...QC_CHECKLIST.map((c) => `- ${c}`),
    "",
    "SESSION AGENDA (60 MIN)",
    ...AGENDA.map((a) => `${a.time} — ${a.item}`),
    "",
    "AUDIT ANSWERS",
    ...Object.entries(audit.answerLabels).map(([k, v]) => `- ${k}: ${v}`),
  ].join("\n");

  const bookingNotes = [
    "Growth Audit session — audit + research brief attached.",
    `Stage: ${stageLine}`,
    `Recommended: ${recommendationLine}`,
    `Score: ${scoreLine}`,
    `Diagnosis: ${auditFocusLine(audit)}`,
    `Program phase: ${audit.bottleneckPhase}`,
    `${moveLabel}: ${audit.fixes[0]}`,
    `Secondary: ${
      audit.secondaryLabels.length ? audit.secondaryLabels.join(", ") : "None"
    }`,
    `Research queued: ${playbook.researchTasks.length} agent tasks · QC/QA before the session.`,
    company !== "Not provided" ? `Company: ${company}` : "",
    website !== "Not provided" ? `Website: ${website}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    generatedAt: now.toISOString(),
    headline,
    scoreLine,
    stageLine,
    recommendationLine,
    bottleneckLabel: audit.bottleneckLabel,
    bottleneckTitle: audit.bottleneckTitle,
    bottleneckWhy: audit.bottleneckWhy,
    secondary: audit.secondaryLabels,
    researchTasks: playbook.researchTasks,
    marketChecks: playbook.marketChecks,
    hypotheses: playbook.hypotheses,
    agenda: AGENDA,
    qcChecklist: QC_CHECKLIST,
    crmSummary,
    bookingNotes,
  };
};
