/**
 * Shared FAQ Q&A data + JSON-LD builder.
 *
 * Keeping the questions here lets both the visible accordion and the
 * FAQPage structured-data schema stay in sync, which is what makes
 * the answers eligible for rich results and AI answer-engine extraction (AEO).
 */

export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    q: "What is the Growth Monster Methodology?",
    a: "It's our proven, step-by-step blueprint for building scalable growth engines. We move away from marketing guesswork and focus on a structured process: deep market research, strategic asset creation, rigorous QA, and data-driven scaling.",
  },
  {
    q: "Are ad spend and usage costs included in the packages?",
    a: "No, our package fees cover our management and strategy. Creative services are not included in the base packages but are available as an additional add-on. Ad spend is paid directly to the advertising platforms (like Meta). Additionally, there are usage-based consumable costs for SMS, emails, and AI usage within the CRM.",
  },
  {
    q: "How does the Performance Partnership work?",
    a: "Our Performance Partnership is an exclusive, application-only model for businesses who are generating $100k+ per month. Instead of standard retainers, we charge a % commission per sale generated through our strategies and systems. It aligns our success directly with your revenue growth. We manage the marketing and you manage the sales process with our support and guidance.",
  },
  {
    q: "Do I need to sign a long-term contract?",
    a: "Our standard Growth Packages are month-to-month because we believe in earning your business every 30 days. However, we typically recommend a minimum 3-month commitment to allow sufficient time for data collection, testing, and optimisation.",
  },
  {
    q: "How long does the initial setup take?",
    a: "We don't charge a separate setup fee. Your first month's payment covers the initial build, which generally takes between 4 to 8 weeks depending on the complexity of your funnel, CRM integrations, and asset creation needs.",
  },
  {
    q: "I've been burned by agencies before. How are you different?",
    a: "We operate as a performance partner, not just an outsourced vendor. With transparent dashboards, daily reporting, and our systematic Core 5 approach, you see exactly where every dollar goes. Plus, our Performance Partnership model ties our revenue directly to your actual sales, completely aligning our incentives.",
  },
  {
    q: "What happens to the assets if we stop working together?",
    a: "You own everything. The ad accounts, the CRM data, the funnels, and the creatives are entirely yours. We build the growth machine inside your business ecosystem, not ours, ensuring you retain all the equity we build together.",
  },
  {
    q: "What if I don't see results right away?",
    a: "We focus on building a sustainable ecosystem, not just quick flashes in the pan. While we often see initial traction within the first 30 days, we recommend a 90-day mindset to properly test, optimize, and scale campaigns based on statistically significant data.",
  },
  {
    q: "Do I need a large ad budget to get started?",
    a: "Not necessarily. While higher budgets allow for faster data collection and scaling, we can start with as little as $30-$50/day on Meta to rigorously test creatives and audiences before scaling what is proven to work.",
  },
  {
    q: "Who handles the creative and ad copy?",
    a: "Depending on your plan or add-ons selected we handle the creatives and copy. Otherwise you will need to provide all the copy and creatives required to build out the campaign. Don't worry though as we are here to help guide you through what and when each creative asset is required.",
  },
];

export const GROWTH_AUDIT_FAQS: FaqItem[] = [
  {
    q: "Is the Growth Audit session really free?",
    a: "Yes — the Growth Audit is completely free with no obligation. We diagnose your funnel and give you a prioritised plan. If it makes sense to work together afterwards, we'll discuss it. If not, you keep the plan.",
  },
  {
    q: "How long does the Growth Audit session take?",
    a: "The session runs for about 1 hour. We use every minute to review your funnel from click to close and identify your biggest growth leaks.",
  },
  {
    q: "What do I need to prepare for the Growth Audit?",
    a: "Just bring your numbers — ad spend, leads, bookings, and closes if you have them. After booking you'll get a short intake form so we can review your business before we meet.",
  },
  {
    q: "What if I don't have much data yet?",
    a: "That's fine. The audit is just as valuable for newer businesses — we'll help you set up the right tracking and benchmarks from day one so you build on a solid foundation.",
  },
  {
    q: "Will I get a written plan from the Growth Audit?",
    a: "Yes. You'll walk away with a prioritised fix-first list and a click-to-close funnel map, so you know exactly what to change and in what order.",
  },
];

export const MY_GROWTH_MONSTER_FAQS: FaqItem[] = [
  {
    q: "Who is My Growth Monster for?",
    a: "Service-based business owners — trades, clinics, professional services, agencies and similar — who have outgrown word of mouth and want strategy and automation that set them free, instead of more hustle. It works whether you already have a team or are about to hire one: months 1–3 we train your team, set the strategy and build the system, then we manage the automation and audit its performance.",
  },
  {
    q: "What exactly is My Growth Monster?",
    a: "The strategy and automation that sets founders free — a self-improving growth system with team training and accountability built in. Months 1–3 we train your team, set the strategy and build the system: tracking, CRM, follow-up, nurture and booking pipeline, plus the reporting your team works from. From month 4 we manage the automation, audit system performance and provide ongoing training support and guidance. Want to run everything in-house? That's our Enterprise add-on — contact us for details.",
  },
  {
    q: "What are the two pathways?",
    a: "Every growth system goes through four stages: design, build, run and improve. Option 1 — we manage your growth systems: we set the strategy, build the system and train your team in months 1–3, then manage the automation, audit performance and train your team to work with our systems (A$2,997/mo for months 1–3, then A$1,997/mo). Option 2 — run everything in-house (Enterprise add-on): we design and build it, then hire, train and certify your team to run and improve it in-house, and stay on as accountability coaches. Enterprise is scoped to your business, so contact us for more information.",
  },
  {
    q: "What happens in the first 3 months?",
    a: "Team training, strategy and the system build. We audit your funnel and set the growth strategy, build the foundation — tracking, CRM, pipelines, automations and attribution — take acquisition live, and train your team on all of it from day one. From month 4 we manage the automation, audit system performance and keep supporting your team. Hiring and certifying new team members is part of the separate Enterprise add-on.",
  },
  {
    q: "Do you hire and train our team?",
    a: "Training your existing team is part of the core offer: hands-on team training in months 1–3, then from month 4 (A$1,997/mo) we train your team to work with our systems, with ongoing training support and guidance (2 hours a month). Want to run everything in-house? Hiring, onboarding and certifying your team, and handing management over to them, is our Enterprise add-on — contact us for more information.",
  },
  {
    q: "How much does it cost?",
    a: "Core — Click-to-Close Managed System: A$2,997/mo for the first three months while we install it, with no lock-in — change your mind anytime. From month 4 it's A$1,997/mo on a 12-month growth management commitment, and from month 16 it stays at A$1,997/mo month to month. Cancel anytime with 30 days' notice. Optional add-ons for core clients: Advanced Strategy from +A$1,000/mo, Lead-Flow +A$2,000/mo once follow-up is fixed. Max stack is A$4,997/mo, plus ad spend and usage. Running everything in-house is our Enterprise add-on, quoted on request — contact us for details. Software only is A$167/mo with account setup and a custom website, or A$197/mo with a monthly group coaching session added.",
  },
  {
    q: "What's included in the core offer?",
    a: "Months 1–3: growth strategy and system architecture, the system build (CRM, follow-up, nurture and booking pipeline) and team training. From month 4: automation management, system performance auditing, a monthly team check-in and accountability, and ongoing training support and guidance (2 hours a month). Throughout: step-by-step process instructions with SOPs and templates, the learning hub for your team, continual support, standard reporting and the Growth Monster App. Usage is capped and included to the cap, then rebilled.",
  },
  {
    q: "Do we get instructions, SOPs and training for our team?",
    a: "Yes — it's built into the core offer. Every process we install comes with step-by-step instructions, written SOPs and templates (call scripts, email and SMS templates, offer frameworks, reporting), plus a learning hub where your team works through recorded walkthroughs and short lessons at their own pace. We're available continually to support you and your team — questions between sessions, blockers, and the monthly team check-in — so nothing stalls waiting for an answer.",
  },
  {
    q: "Is there a lock-in?",
    a: "The first three months are no lock-in — change your mind anytime. From month 4 it's a 12-month growth management commitment at A$1,997/mo, and from month 16 it stays at A$1,997/mo month to month, cancellable anytime with 30 days' notice. You own your system throughout — accounts, data, pipelines, SOPs and training library. Terms apply and are shared in writing before you start.",
  },
  {
    q: "What happens after month 3?",
    a: "From month 4 we manage the automation, audit system performance every month and provide ongoing training support and guidance, with a monthly team check-in and accountability — on a 12-month commitment at A$1,997/mo. After that it stays at A$1,997/mo month to month, cancellable with 30 days' notice. You can add Advanced Strategy — a 1-1 growth session with your operations manager — or Lead-Flow once the core is working.",
  },
  {
    q: "Do I own the system?",
    a: "Yes. Everything we build lives in your accounts and belongs to you — pipelines, automations, data, SOPs and training library. You're never renting your growth.",
  },
  {
    q: "What would it cost to hire this in-house instead?",
    a: "A growth machine needs four seats: a growth operator or manager (indicatively A$95k–A$130k), a media buyer or creative (A$80k–A$110k), an automation and CRM specialist (A$85k–A$115k) and a setter or closer (A$65k–A$85k plus commission). That's roughly A$325,000–A$440,000 a year before superannuation, recruitment fees, software and 3–6 months of ramp. Hiring the same four seats remotely from the Philippines costs indicatively A$61,000–A$104,000 a year — cheaper on paper, but you still design the system, write the SOPs, hire, train and manage performance across a time zone. With the managed system you still build that team, on-shore or remote, but you don't need to hire a senior growth lead to design it: we install the system first, then you hire into it.",
  },
  {
    q: "Do you manage it forever, or do we take it in-house?",
    a: "Either. We can keep running the system with you, or move it in-house through our Enterprise add-on — a separate add-on scoped to your team, so contact us for details. Under our fair use policy the managed service is a bridge, not a permanent outsourced department: once your team is certified and running the machine, management comes in-house and we stay on as your accountability coaches, performance educators and strategic advisors — advising, training and holding the standard, not doing the work for you. The handover point is agreed in writing before you start — it's set by your team's certification, not a calendar date.",
  },
  {
    q: "What is the online growth audit?",
    a: "Six questions across the six layers of a growth machine — data, acquisition, conversion, CRM, AI and team. It scores each layer out of 100, names the bottleneck capping your growth, and gives you the first three fixes. It takes about two minutes and needs no email.",
  },
  {
    q: "Do I have to book a call to get my result?",
    a: "No. The online audit is free and instant. If you want the bottleneck walked through with you, book a free Growth Audit session — one hour, no obligation, and you keep the plan either way.",
  },
  {
    q: "How do we get started?",
    a: "Run the online growth audit or book a Growth Audit session. We'll review your funnel, map the system we'd install for your business, and confirm whether the managed system is the right fit.",
  },
];

/**
 * Build a schema.org FAQPage JSON-LD object from a list of Q&As.
 */
export const buildFaqSchema = (faqs: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
});
