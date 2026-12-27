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
}

export interface OfferCommitmentStep {
  step: string;
  label: string;
  note: string;
}

export const OFFER = {
  headline: "Install. Run. Teach. Stay.",
  intro:
    "Months 1–3 we install it and teach your team to run everything. From month 4 we run it with you and stay on as accountability partners on a 12-month growth management commitment — then month to month. Monthly team check-in, performance audit and accountability for your team. You own your system, and handover is whenever you're ready.",

  core: {
    name: "Core — Click-to-Close Managed System",
    prices: [
      {
        label: "Months 1–3 · Install",
        price: "A$2,997",
        unit: "/mo",
        note: "No lock-in — change your mind anytime.",
      },
      {
        label: "Months 4–15 · Growth management",
        price: "A$1,997",
        unit: "/mo",
        note: "12-month commitment once the install is done.",
      },
      {
        label: "Month 16+ · Month to month",
        price: "A$1,997",
        unit: "/mo",
        note: "Stays at A$1,997. Cancel anytime with 30 days' notice.",
      },
    ] as OfferPrice[],
    includes: [
      "System install",
      "Follow-up, nurture & booking pipeline",
      "Monthly team check-in + performance audit",
      "Team accountability",
      "Teaching, capped at 2 hours a month",
      "Standard reporting",
      "Growth Monster App included",
      "Usage capped and included, then rebilled",
    ],
  },

  commitment: [
    {
      step: "01",
      label: "Months 1–3",
      note: "A$2,997/mo. No lock-in — change your mind anytime.",
    },
    {
      step: "02",
      label: "Months 4–15",
      note: "A$1,997/mo on a 12-month growth management commitment.",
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
        "Custom dashboards & monthly pipeline conversion audit",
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
  ] as OfferAddOn[],

  maxStack: "A$4,997/mo + ad spend & usage",

  ladder: [
    {
      step: "01",
      label: "Free portal & growth audit",
      note: "No cost, no obligation",
    },
    {
      step: "02",
      label: "Software — A$167/mo",
      note: "A$197/mo with custom setup + website",
    },
    {
      step: "03",
      label: "Core managed system",
      note: "A$2,997/mo for 3 months, then A$1,997/mo",
    },
    { step: "04", label: "Add-ons", note: "Advanced Strategy or Lead-Flow" },
  ],

  ladderNote:
    "A$197/mo is the software price. The managed system is never A$197.",

  handover:
    "When you're ready, we train your team and hand it over. You own your system — and we stay on to keep quality and team performance running smoothly.",
};
