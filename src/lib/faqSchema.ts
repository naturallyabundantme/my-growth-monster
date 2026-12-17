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
    a: "One audience: Australian trade and service businesses — plumbers, electricians, builders, landscapers, clinics and similar — that have outgrown word of mouth and need a system instead of more hustle. If you already have a team, or are ready to hire one, the 6-month build fits.",
  },
  {
    q: "What exactly is My Growth Monster?",
    a: "It's our done-for-you growth machine architecture and engineering service. You buy a six-month build: month 1 we diagnose and design the machine, months 2–5 we build it inside your accounts and hire and train the people who run it, month 6 we hand it over. You finish owning the accounts, data, SOPs and training library.",
  },
  {
    q: "What happens during the 6-month program?",
    a: "We move through six phases: audit and architecture, hiring and training your team, foundation build, launching acquisition, automating and optimising, then handover. By month six your team runs the machine and you own everything — accounts, data, SOPs and training library.",
  },
  {
    q: "Do you really hire and train our team?",
    a: "Yes. We define the roles and scorecards, help you source and interview candidates, then train your people inside your live system with SOPs and recorded walkthroughs. We certify them before handover so you know the capability stays in your business.",
  },
  {
    q: "What does the ongoing support look like after 6 months?",
    a: "We continue with ongoing 1-1s with your team. You don't need to attend — your team is running things now. The sessions are for them: reviewing numbers, solving bottlenecks and keeping the system improving.",
  },
  {
    q: "How much does it cost?",
    a: "The 6-month build is a fixed monthly fee for six months, scoped to the size of your team, and the two continuity options after month six are a fraction of that fee. We don't publish a price list because scope changes with team size — but you get the numbers in writing before anything starts, and nothing is charged until you've seen them.",
  },
  {
    q: "Is there a guarantee?",
    a: "Yes — the Month-6 guarantee. If your growth machine isn't built, documented and running with your own trained team by the end of the six months, we keep working with you until it is, at no extra cost. You also own everything we build, so there is nothing to buy back if you leave. Terms apply — the full terms are in writing and shared before you start.",
  },
  {
    q: "What happens after the 6 months are over?",
    a: "You pick one of two continuity options. Growth Machine Continuity keeps us as your growth architect and engineering department, building and coaching with ongoing 1-1s with your team. Growth OS Continuity gives your team the software, learning hub, resource library, support portal and monthly accountability calls. Either way your team runs the machine and you own everything.",
  },
  {
    q: "Do I own the system when it's done?",
    a: "Yes. Everything we build lives in your accounts and belongs to you — pipelines, automations, data, SOPs and training library. You're never renting your growth.",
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
    a: "Run the online growth audit or book a Growth Audit session. We'll review your funnel, map the machine we'd build for your business, and confirm whether the 6-month build is the right fit — and what continuity looks like for your team afterwards.",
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
