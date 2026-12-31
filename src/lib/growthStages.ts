/**
 * The growth stages — the ladder, told from the owner's chair.
 *
 * Each stage carries the pain an owner actually feels at that point and the
 * opportunity our services open up. Prices mirror the Growth Monster Offer
 * Breakdown (31 Dec 2026) and `OFFER.ladder`; nothing here invents a price,
 * a term or an inclusion.
 */

export interface GrowthStage {
  id: string;
  step: string;
  name: string;
  price: string;
  /** One line on what this stage feels like. */
  summary: string;
  /** What the owner is living with at this stage. */
  pain: string[];
  /** What our services open up at this stage. */
  opportunity: string[];
  cta: { label: string; href: string };
}

export const GROWTH_STAGES: GrowthStage[] = [
  {
    id: "stage-00",
    step: "00",
    name: "Free self-audit + Growth Portal",
    price: "Free",
    summary: "You can feel the leak. You can't yet name it.",
    pain: [
      "Something is slipping, but you can't point at where.",
      "Every fix so far has been a guess dressed up as a plan.",
      "Courses and tools you bought are sitting half-finished.",
    ],
    opportunity: [
      "A two-minute self-audit that names the likely leak in your own numbers.",
      "Training, templates and SOPs your team can learn from — free.",
      "No cost, no obligation, no email needed.",
    ],
    cta: { label: "Run the free self-audit", href: "/#growth-audit" },
  },
  {
    id: "stage-0a",
    step: "0a",
    name: "Starter software",
    price: "A$7/mo or A$27/mo",
    summary: "Enquiries live in your inbox, your phone and a notebook.",
    pain: [
      "Leads sit in three places and none of them talk to each other.",
      "You're the only one who knows what happened to a quote.",
      "You're not ready to pay for a full system yet.",
    ],
    opportunity: [
      "One place for enquiries and follow-up, from A$7/mo.",
      "Start small and move up when it earns it.",
      "What each plan includes is confirmed at sign-up.",
    ],
    cta: { label: "See the offer", href: "/#offer" },
  },
  {
    id: "stage-01",
    step: "01",
    name: "Growth Monster App",
    price: "A$167/mo · 30-day trial",
    summary: "You have software. Nobody's running it.",
    pain: [
      "The app is set up and half-used.",
      "Quotes go quiet and nobody notices for a week.",
      "You're paying for tools that don't talk to each other.",
    ],
    opportunity: [
      "App, support portal, custom onboarding and website.",
      "You or your team run it, with support behind you.",
      "30-day trial, so you can see it working first.",
    ],
    cta: { label: "See the offer", href: "/#offer" },
  },
  {
    id: "stage-02",
    step: "02",
    name: "App + weekly group coaching",
    price: "A$197/mo · 30-day trial",
    summary: "You're doing it alone, and skipping the boring parts.",
    pain: [
      "No one checks whether you actually did the work.",
      "You implement for a week, then the busy season swallows it.",
      "You can't tell what to fix first.",
    ],
    opportunity: [
      "A weekly group coaching call led by our manager, with Josh joining monthly as a guest.",
      "A monthly performance audit and clear priorities.",
      "Everything in the App included.",
    ],
    cta: { label: "See the offer", href: "/#offer" },
  },
  {
    id: "stage-03",
    step: "03",
    name: "Paid Growth Audit",
    price: "A$997 once",
    summary:
      "Five problems, no diagnosis, and you're guessing which to fix first.",
    pain: [
      "You've had opinions from agencies, not a diagnosis.",
      "Money goes into ads while follow-up still leaks.",
      "Nobody can show you the order to fix things in.",
    ],
    opportunity: [
      "A full diagnosis of follow-up, offer, funnel and numbers.",
      "A written plan in priority order, plus a findings session.",
      "Credited to Managed month 1 if you start within 30 days of the report.",
    ],
    cta: { label: "Book the A$997 audit", href: "/#book-session" },
  },
  {
    id: "stage-3a",
    step: "3a",
    name: "Follow-Up Management",
    price: "A$197/week",
    summary: "One pipeline is quietly leaking and you're too busy to watch it.",
    pain: [
      "Small breaks go unnoticed for weeks.",
      "Stuck leads sit in a stage until they go cold.",
      "You don't have time to check the automations yourself.",
    ],
    opportunity: [
      "One pipeline monitored and kept running.",
      "A weekly stuck-lead check and a monthly summary.",
      "Up to two small tweaks a month (wording, timing, tags).",
    ],
    cta: { label: "See the offer", href: "/#offer" },
  },
  {
    id: "stage-3b",
    step: "3b",
    name: "CRO Audit & Testing",
    price: "A$197/week",
    summary: "Traffic arrives and leaves, and nobody knows why.",
    pain: [
      "Redesigns are guesses dressed up as opinions.",
      "You can't tell whether the page or the offer is the problem.",
      "Nothing is tested, so nothing improves.",
    ],
    opportunity: [
      "A monthly conversion audit: message, offer, proof, friction, tracking.",
      "One prioritised test a month with a clear hypothesis.",
      "Results in plain numbers.",
    ],
    cta: { label: "See the offer", href: "/#offer" },
  },
  {
    id: "stage-04",
    step: "04",
    name: "Ads Management — entry",
    price: "A$100/week · 14-day free trial",
    summary: "Ads run, money leaves, nothing is tracked.",
    pain: [
      "One campaign, badly run, is worse than none.",
      "You don't know which enquiries came from where.",
      "You're paying someone to guess with your money.",
    ],
    opportunity: [
      "One campaign run properly, with static images and tracking checked.",
      "Launches only after your written approval.",
      "14-day free trial: $0 until day 14.",
    ],
    cta: { label: "See the offer", href: "/#offer" },
  },
  {
    id: "stage-05",
    step: "05",
    name: "Managed Growth Systems",
    price: "A$2,997/mo → A$1,997/mo",
    summary: "Everything still runs through you.",
    pain: [
      "You're the bottleneck and the backup for every follow-up.",
      "Evenings and weekends go to admin, not to your family.",
      "Growth stops the moment you stop.",
    ],
    opportunity: [
      "We audit, design and build your follow-up system in months 1–3.",
      "From month 4 we manage and improve it, and report in plain numbers.",
      "Strategy included. No extra staff needed. You approve every word.",
    ],
    cta: { label: "Book the A$997 audit", href: "/#book-session" },
  },
  {
    id: "stage-06",
    step: "06",
    name: "Add-ons: Ads Growth & Performance Coaching",
    price: "A$2,997/mo → A$1,997/mo each",
    summary:
      "The system works, but the diary still has gaps and your manager is carrying decisions they were never trained for.",
    pain: [
      "Follow-up is fixed, but the diary still has quiet weeks.",
      "Your manager is making leadership calls they're not equipped for.",
      "The creative is stale, so the same people see the same ad.",
    ],
    opportunity: [
      "Ads Growth per platform: three campaigns, generated video and image testing.",
      "Performance coaching and accountability per member.",
      "Each unit runs on its own clock from its start date.",
    ],
    cta: { label: "See the add-ons", href: "/#offer" },
  },
];
