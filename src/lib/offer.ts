/**
 * The offer, in one place — matches the Growth Monster Offer Breakdown
 * (31 Dec 2026). Every price and inclusion on the page, in the FAQs and in
 * the sales survey reads from here so the numbers can never drift apart.
 *
 * Rules carried over from the breakdown:
 * - All prices AUD. No GST is added (not GST-registered).
 * - No results guarantee on any rung.
 * - UNRESOLVED items (starter-tier inclusions, Managed's term structure,
 *   cancellation wording inside a commitment, coaching format, the editing
 *   cap, setup fees, annual prepay, charity discount) are never stated here
 *   as settled.
 */

export interface OfferPrice {
  label: string;
  price: string;
  unit: string;
  note: string;
}

export interface OfferAddOn {
  /** Anchor id so other sections can link straight to this add-on. */
  id: string;
  /** Short label for the add-on tab. */
  tab: string;
  name: string;
  price: string;
  timing: string;
  includes: string[];
  notIncluded?: string[];
}

export interface OfferTerm {
  label: string;
  note: string;
}

export interface LadderRung {
  step: string;
  label: string;
  price: string;
  note: string;
  highlight?: boolean;
}

export interface InHouseRole {
  role: string;
  salary: string;
  note: string;
}

export const OFFER_TERMS_NOTE =
  "All prices AUD. No GST added. Ad spend is always separate and paid by you directly to Meta or Google. No results guarantee on any plan.";

export const OFFER = {
  headline: "Strategy & automation that sets founders free.",
  intro:
    "Managed Growth Systems: we audit, design and build your follow-up system, then manage it end to end and report back. Strategy is included, and you don't need to hire anyone to run it. A$2,997/mo for months 1–3, then A$1,997/mo. Add ads or coaching when you're ready.",

  core: {
    name: "Managed Growth Systems",
    promise:
      "We build it. We run it. You get your evenings back — and you still approve every word.",
    /** Plain-language summary of the core, grouped for easy reading. */
    groups: [
      {
        title: "We build it",
        when: "Months 1–3",
        items: [
          "Audit your numbers and find where enquiries slip away",
          "Plan the strategy — it's included, never sold separately",
          "Set up your pipeline, follow-up, nurture and booking",
        ],
      },
      {
        title: "We run it",
        when: "Month 4 onwards",
        items: [
          "Keep every automation running and fix what breaks",
          "Daily short content + a weekly longer piece",
          "A$100/mo usage credits for SMS, AI & phone",
        ],
      },
      {
        title: "You stay in control",
        when: "Every month",
        items: [
          "Plain-numbers report on what came in and what closed",
          "Nothing goes public without your written approval",
          "No extra staff needed on your side",
        ],
      },
    ],
    prices: [
      {
        label: "Months 1–3 · Audit, design & build",
        price: "A$2,997",
        unit: "/mo",
        note: "We build your follow-up system and start managing it.",
      },
      {
        label: "Month 4 onwards · Manage",
        price: "A$1,997",
        unit: "/mo",
        note: "We keep it running, improve it and report the numbers.",
      },
    ] as OfferPrice[],
    termNote:
      "The term and cancellation details for Managed are confirmed in writing before you start.",
    includes: [
      "Strategy included",
      "Audit → design → build → manage → improve",
      "Pipeline, automations, follow-up & nurture, built and managed end to end",
      "Reporting in plain numbers",
      "A$100/mo usage credits (SMS, AI & phone; not email or ad spend)",
      "Daily short content + a weekly longer piece",
      "No extra staff needed on your side",
      "Nothing goes public without your written approval",
    ],
    youDo: [
      "Approve exact copy and offers",
      "Handle the real customer conversations",
      "Give us access promptly",
    ],
    notIncluded: [
      "Ad spend",
      "Ads management or coaching (add-ons)",
      "Unlimited one-to-one time with Growth Monster's founder",
      "Out-of-scope work (quoted first, no surprise invoices)",
    ],
    usageNote:
      "Usage beyond the A$100/mo credit is pay-as-you-go, at rates shown before you start.",
  },

  addOns: [
    {
      id: "add-on-ads-management",
      tab: "Ads Management",
      name: "Ads Management — entry",
      price: "A$100/week",
      timing: "14-day free trial · then rolling weekly",
      includes: [
        "1 campaign, 1 offer, 1 destination, 1 audience or service area",
        "Static images only (your own video can run as supplied, unedited)",
        "Setup, ad copy, targeting and tracking check",
        "Launches only after your written approval",
        "Monitoring, adjustments and an end-of-trial summary",
      ],
      notIncluded: ["Ad spend (you pay Meta directly)", "Video editing"],
    },
    {
      id: "add-on-ads-growth",
      tab: "Ads Growth",
      name: "Ads Growth — creative director",
      price: "A$2,997/mo",
      timing: "Per platform · months 1–3, then A$1,997/mo",
      includes: [
        "3 campaigns: Offer, Retargeting & Awareness",
        "Generated video + static images",
        "Creative testing: kill or scale on evidence",
        "Some editing included (not unlimited)",
        "Reporting and budget pacing within your approved cap",
        "Meta and Google are separate units",
      ],
      notIncluded: ["Ad spend", "New offer creation"],
    },
    {
      id: "add-on-performance-coaching",
      tab: "Coaching",
      name: "Performance Coaching & Accountability",
      price: "A$2,997/mo",
      timing: "Per member · months 1–3, then A$1,997/mo",
      includes: [
        "Performance coaching and accountability for leadership",
        "Client communication",
        "Mindful, present execution",
        "Team skills",
        "Commitments and follow-through review",
      ],
      notIncluded: [
        "Strategy (already included in Managed)",
        "Therapy or clinical services",
      ],
    },
  ] as OfferAddOn[],

  fullStack:
    "Managed + both ad platforms + owner & manager coaching: A$14,985/mo for months 1–3, then A$9,985/mo, plus ad spend.",

  terms: [
    {
      label: "Managed Growth Systems",
      note: "A$2,997/mo for months 1–3, then A$1,997/mo. Term and cancellation details are confirmed in writing before you start.",
    },
    {
      label: "Ads Growth & Performance Coaching",
      note: "Months 1–3 month to month, then A$1,997/mo on a 12-month commitment, then month to month. Each platform or member runs on its own clock from its start date.",
    },
    {
      label: "Ads Management — A$100/week",
      note: "14-day free trial: card on file, $0 until day 14. Cancel in writing before day 14 and there's no fee. After that it's rolling weekly with no lock-in and 7 days' written notice.",
    },
  ] as OfferTerm[],

  ladder: [
    {
      step: "00",
      label: "Free self-audit + Growth Portal",
      price: "Free",
      note: "See the likely leak in your own numbers. The Portal gives you training, templates, SOPs and community. It isn't free software.",
    },
    {
      step: "0a",
      label: "Starter software",
      price: "A$7/mo or A$27/mo",
      note: "Entry-level software plans. What each includes is confirmed at sign-up.",
    },
    {
      step: "01",
      label: "Growth Monster App",
      price: "A$167/mo · 30-day trial",
      note: "App, support portal, custom onboarding and website. You or your team run it.",
    },
    {
      step: "02",
      label: "App + weekly group coaching",
      price: "A$197/mo · 30-day trial",
      note: "Everything in the App, plus a weekly group coaching call led by our manager (Josh joins monthly as a guest) and a monthly performance audit.",
    },
    {
      step: "03",
      label: "Paid audit",
      price: "A$997 once",
      note: "Full diagnosis of follow-up, offer, funnel and numbers, a written plan in priority order and a findings session. Credited to Managed month 1 if you start within 30 days of the report.",
    },
    {
      step: "3a",
      label: "Follow-Up Management",
      price: "A$197/week",
      note: "One pipeline. Core follow-up automations checked and kept running, a weekly stuck-lead check, a monthly summary and up to 2 small tweaks a month.",
    },
    {
      step: "3b",
      label: "CRO Audit & Testing",
      price: "A$197/week",
      note: "One page or funnel. A monthly conversion audit and one prioritised test a month, with results in plain numbers.",
    },
    {
      step: "04",
      label: "Ads Management — entry",
      price: "A$100/week · 14-day free trial",
      note: "One campaign run properly with static images. Ad spend separate.",
    },
    {
      step: "05",
      label: "Managed Growth Systems",
      price: "A$2,997/mo → A$1,997/mo",
      note: "Done for you: strategy, build and management of your follow-up system.",
      highlight: true,
    },
    {
      step: "06",
      label: "Add-ons",
      price: "A$2,997/mo → A$1,997/mo each",
      note: "Ads Growth (per platform) and Performance Coaching & Accountability (per member).",
    },
  ] as LadderRung[],

  ladderNote:
    "Fix the bucket before pouring more in: we don't sell more ads while follow-up is still leaking.",

  portal: {
    title: "The Growth Portal — free for everyone",
    intro:
      "Every rung starts with the Growth Portal: training, templates and SOPs your team can learn from, plus support and guidance coaching. It's free, and it's training, not software.",
    cards: [
      {
        title: "Learning hub",
        body: "Short lessons and recorded walkthroughs your team works through at their own pace.",
      },
      {
        title: "Templates & SOPs",
        body: "Step-by-step process instructions, written SOPs and templates you can put to work straight away.",
      },
      {
        title: "Personal development pathways & resource library",
        body: "Structured pathways and a library of resources for owners and their teams.",
      },
      {
        title: "Support & guidance coaching",
        body: "Support and guidance through the Portal and the community, so you're never stuck guessing.",
      },
    ],
  },

  inHouse: {
    intro:
      "Building a growth department in-house means four seats, and salaries are only the start. Here's what it costs on-shore in Australia or remote from the Philippines, before recruitment and the months it takes to get productive.",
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
          note: "Keeps pipelines and automations clean",
        },
        {
          role: "Setter / closer",
          salary: "A$65k–A$85k + commission",
          note: "Works the leads the system produces",
        },
      ] as InHouseRole[],
      total: "A$325,000–A$440,000 a year",
      footnote:
        "Indicative full-time Australian salaries, before superannuation, recruitment fees, software and 3–6 months of ramp. Not a quote: your numbers depend on seniority and location.",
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
          note: "Keeps pipelines and automations clean",
        },
        {
          role: "Setter / closer",
          salary: "A$12k–A$20k + commission",
          note: "Works the leads the system produces",
        },
      ] as InHouseRole[],
      total: "A$61,000–A$104,000 a year",
      footnote:
        "Indicative full-time remote salaries for experienced Philippines-based hires, converted to AUD, before recruitment fees, software and ramp. Cheaper on paper, but you still design the system, write the SOPs, hire, train and manage performance across a time zone.",
    },
  },

  managedVsHire: {
    title: "Managed Growth Systems needs no extra staff",
    body: "You don't have to hire, train or manage a growth team to get your follow-up fixed. We build the system and run it for you, and your team keeps doing the real customer conversations.",
    points: [
      "Strategy included. It's never sold separately.",
      "We audit, design, build, manage and improve.",
      "You approve the exact copy and offers before anything goes out.",
      "Extra work is quoted first. No surprise invoices.",
    ],
  },

  /** What Managed Growth Systems does, in order. */
  stages: [
    { step: "01", title: "Audit", note: "Find the leak in your numbers" },
    { step: "02", title: "Design", note: "Plan the follow-up system" },
    { step: "03", title: "Build", note: "Pipeline, automations, nurture" },
    { step: "04", title: "Manage", note: "We keep it running" },
    { step: "05", title: "Improve", note: "Maximise and test" },
  ],
};
