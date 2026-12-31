/**
 * The managed offer, in one place.
 *
 * Every price and inclusion on the page, in the FAQs and in the sales survey
 * reads from here so the numbers can never drift apart.
 */

export interface OfferPrice {
  label: string;
  price: string;
  unit: string;
  note: string;
}

export interface OfferAddOn {
  name: string;
  price: string;
  timing: string;
  includes: string[];
  /** Priced on request — shows a "contact us" action instead of a fee. */
  contact?: boolean;
}

export interface OfferCommitmentStep {
  step: string;
  label: string;
  note: string;
}

export interface InHouseRole {
  role: string;
  salary: string;
  note: string;
}

export const OFFER = {
  headline: "Strategy & automation that sets founders free.",
  intro:
    "A self-improving growth system with team training and accountability built in. Months 1–3: team training, strategy and the system build. From month 4, at A$1,997/mo, we manage the automation, audit system performance and train your team to work with our systems — on a 12-month commitment, then month to month. You own your system. Want to run everything in-house? That's our Enterprise add-on — contact us for more information.",

  core: {
    name: "Core — Click-to-Close Managed System",
    prices: [
      {
        label: "Months 1–3 · Strategy, build & team training",
        price: "A$2,997",
        unit: "/mo",
        note: "No lock-in — change your mind anytime.",
      },
      {
        label: "Months 4–15 · Managed + team trained on our systems",
        price: "A$1,997",
        unit: "/mo",
        note: "We train your team to work with our systems. 12-month commitment.",
      },
      {
        label: "Month 16+ · Month to month",
        price: "A$1,997",
        unit: "/mo",
        note: "Stays at A$1,997. Cancel anytime with 30 days' notice.",
      },
    ] as OfferPrice[],
    includes: [
      "Growth strategy & system architecture",
      "System build: CRM, follow-up, nurture & booking pipeline",
      "Team training in months 1–3",
      "From month 4: your team trained to work with our systems",
      "Automation management from month 4",
      "System performance auditing",
      "Monthly team check-in & accountability",
      "Ongoing training support & guidance (2 hours a month)",
      "Step-by-step process instructions, SOPs & templates",
      "Learning hub for your team",
      "Continual support for you and your team",
      "Standard reporting",
      "Growth Monster App included",
      "Usage capped and included, then rebilled",
    ],
  },

  commitment: [
    {
      step: "01",
      label: "Months 1–3",
      note: "Team training, strategy and system build. A$2,997/mo, no lock-in — change your mind anytime.",
    },
    {
      step: "02",
      label: "Months 4–15",
      note: "Automation management, performance auditing and ongoing training support. A$1,997/mo on a 12-month commitment.",
    },
    {
      step: "03",
      label: "Month 16 onwards",
      note: "Stays at A$1,997/mo, month to month. Cancel anytime with 30 days' notice.",
    },
  ] as OfferCommitmentStep[],

  addOns: [
    {
      name: "Advanced Strategy",
      price: "From +A$1,000/mo",
      timing: "From month 4 · core clients only",
      includes: [
        "1-1 growth session with your operations manager",
        "Strategy & implementation performance",
        "Leadership skills coaching",
        "Custom dashboards",
        "Monthly pipeline conversion audit",
      ],
    },
    {
      name: "Lead-Flow",
      price: "+A$2,000/mo",
      timing: "After follow-up is fixed",
      includes: [
        "Ads inside the system",
        "Creative & retargeting",
        "Ad spend billed separately",
      ],
    },
    {
      name: "Enterprise — run everything in-house",
      price: "Contact us",
      timing: "Enterprise add-on · scoped to your business",
      includes: [
        "Role scorecards & hiring support",
        "Interviews & onboarding",
        "Team training & certification",
        "Management handover to your in-house team",
        "Accountability coaching after handover",
      ],
      contact: true,
    },
  ] as OfferAddOn[],

  maxStack:
    "A$4,997/mo + ad spend & usage. Enterprise (in-house) is quoted separately.",

  ladder: [
    {
      step: "01",
      label: "Free portal & growth audit",
      note: "No cost, no obligation",
    },
    {
      step: "02",
      label: "Software — A$167/mo",
      note: "A$167/mo with account setup + custom website. A$197/mo adds a monthly group coaching session.",
    },
    {
      step: "03",
      label: "Core managed system",
      note: "A$2,997/mo for 3 months, then A$1,997/mo",
    },
    {
      step: "04",
      label: "Add-ons",
      note: "Advanced Strategy, Lead-Flow or Enterprise (in-house)",
    },
  ],

  support: {
    title: "You're never left guessing",
    intro:
      "Every process we install comes with the instructions to run it — written down, recorded and taught. Your team learns the system in our learning hub, and we stay available to you and your team continually.",
    cards: [
      {
        title: "Step-by-step process instructions",
        body: "Every process comes with the exact steps, checklists and order of operations your team follows — no guesswork and no tribal knowledge.",
      },
      {
        title: "SOPs & templates",
        body: "Written SOPs, call scripts, email and SMS templates, offer frameworks and reporting templates — all in your accounts and yours to keep.",
      },
      {
        title: "Learning hub",
        body: "A training library your team works through at their own pace: recorded walkthroughs and short lessons on each part of the machine.",
      },
      {
        title: "Continual support",
        body: "We stay available to you and your team — questions between sessions, blockers, and the monthly team check-in — so nothing stalls waiting for an answer.",
      },
    ],
  },

  inHouse: {
    intro:
      "An in-house growth department is four seats, and salaries are only the start. Here's what it costs to build one from scratch — on-shore in Australia, or remote from the Philippines — before recruitment and the months it takes to get productive.",
    onShore: {
      label: "Australia · on-shore",
      roles: [
        {
          role: "Growth operator / growth manager",
          salary: "A$95k–A$130k",
          note: "Owns the numbers, priorities and reporting cadence",
        },
        {
          role: "Media buyer / creative",
          salary: "A$80k–A$110k",
          note: "Runs acquisition, creative testing and scaling",
        },
        {
          role: "Automation & CRM specialist",
          salary: "A$85k–A$115k",
          note: "Keeps pipelines, workflows and AI agents clean",
        },
        {
          role: "Setter / closer",
          salary: "A$65k–A$85k + commission",
          note: "Works the leads the system produces",
        },
      ] as InHouseRole[],
      total: "A$325,000–A$440,000 a year",
      footnote:
        "Indicative full-time Australian salaries, before superannuation, recruitment fees, software and 3–6 months of ramp. Not a quote — your numbers depend on seniority and location. With the managed system you still build this team, but you don't need to hire a senior growth lead to design it: we install the system first, then you hire into it.",
    },
    remote: {
      label: "Philippines · remote",
      roles: [
        {
          role: "Growth operator / growth manager",
          salary: "A$18k–A$30k",
          note: "Owns the numbers, priorities and reporting cadence",
        },
        {
          role: "Media buyer / creative",
          salary: "A$15k–A$26k",
          note: "Runs acquisition, creative testing and scaling",
        },
        {
          role: "Automation & CRM specialist",
          salary: "A$16k–A$28k",
          note: "Keeps pipelines, workflows and AI agents clean",
        },
        {
          role: "Setter / closer",
          salary: "A$12k–A$20k + commission",
          note: "Works the leads the system produces",
        },
      ] as InHouseRole[],
      total: "A$61,000–A$104,000 a year",
      footnote:
        "Indicative full-time remote salaries for experienced Philippines-based hires, converted to AUD, before recruitment fees, software and ramp. Cheaper on paper — but the salary isn't the hard part. You still design the system, write the SOPs, hire, train and manage performance, across a time zone, with no reporting cadence in place. That's the work the managed system installs first, so remote or on-shore, your team has something to run.",
    },
  },

  fairUse: {
    title: "We manage it, or you move it in-house",
    body: "The managed system is a bridge, not a permanent outsourced department. We can keep running it with you, or move it in-house through our Enterprise add-on — and at the point your team is certified and running the machine, management comes in-house under our fair use policy.",
    points: [
      "Managed by us: we run the system with you, and hold the monthly team check-in, performance audit and accountability.",
      "Moved in-house (Enterprise add-on): we hire, train and certify your team, then they run the machine day to day — and you keep the system, SOPs and training library.",
      "After handover we stay on as your accountability coaches, performance educators and strategic advisors — advising, training and holding the standard, not doing the work for you.",
      "The handover point is agreed in writing before you start. It's set by your team's certification, not a calendar date.",
    ],
  },

  handover:
    "On the A$1,997/mo plan we train your team to work with our systems. Want to run everything in-house? That's our Enterprise add-on: we help you hire, train and certify your in-house team, then hand management over to them — and stay on to keep quality and team performance running smoothly. Contact us for more information.",

  /** The four stages every growth system goes through, on either pathway. */
  stages: [
    {
      step: "01",
      title: "Design",
      note: "Audit, architecture and the blueprint",
    },
    {
      step: "02",
      title: "Build",
      note: "Tracking, CRM, follow-up and acquisition",
    },
    {
      step: "03",
      title: "Run",
      note: "Daily operation, reporting and follow-up",
    },
    {
      step: "04",
      title: "Improve",
      note: "Performance audits and optimisation",
    },
  ],

  pathways: [
    {
      option: "Option 1",
      title: "We manage your growth systems",
      summary:
        "Months 1–3 we set the strategy, build the system and train your team. From month 4 we manage the automation, audit system performance and train your team to work with our systems.",
      price: "A$2,997/mo for months 1–3, then A$1,997/mo",
      contact: false,
      stages: [
        "Design — strategy and system architecture",
        "Build — we build it in your accounts and train your team",
        "Run — we manage the automation; your team works with our systems",
        "Improve — system performance audits and ongoing training",
      ],
    },
    {
      option: "Option 2 · Enterprise add-on",
      title: "Run everything in-house",
      summary:
        "We design and build the system, then hire, train and certify your team to run and improve it themselves. We stay on as accountability coaches, performance educators and strategic advisors.",
      price: "Enterprise — contact us for more information",
      contact: true,
      stages: [
        "Design — we audit and architect your system",
        "Build — we install it and train your team on it",
        "Run — your certified team runs it in-house",
        "Improve — we coach your team to optimise it",
      ],
    },
  ],
};
