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
    a: "Established service businesses that are fully booked, but enquiries slip through, quotes go quiet and everything still runs through the owner. It's not a fit if you can't take on extra work, want a results guarantee, or want Growth Monster's founder personally on daily delivery.",
  },
  {
    q: "What exactly is Managed Growth Systems?",
    a: "We audit, design and build your follow-up system — pipeline, automations, follow-up and nurture — then manage it end to end and report back in plain numbers. Strategy is included. You don't need extra staff: your team handles the real customer conversations and approves the exact copy and offers.",
  },
  {
    q: "How is this different from a fractional CMO or business growth consultant?",
    a: "A fractional CMO or business growth consultant usually advises and leaves the doing to you. We audit, design, build and manage your follow-up system ourselves, with strategy included, and report back in plain numbers. Your team keeps handling the real customer conversations.",
  },
  {
    q: "What business automation do you set up?",
    a: "The automations that stop enquiries slipping through: a fast reply to every new enquiry, quote follow-up, missed-call text-back where it suits your business, nurture for people who aren't ready yet, and a pipeline that shows where every lead is. It all lives in your account, and you approve every word before it goes out.",
  },
  {
    q: "Do I need a CRM for my small business?",
    a: "If your enquiries live in your inbox, your phone and your head, that's usually where leads get lost, so yes. The Growth Monster App is A$167/mo with a 30-day trial, including custom onboarding and a website, if you want to run it yourself. With Managed Growth Systems, we set it up and run it for you.",
  },
  {
    q: "How much does it cost?",
    a: "Managed Growth Systems is A$2,997/mo for months 1–3, then A$1,997/mo. Term and cancellation details are confirmed in writing before you start. Optional add-ons: Ads Management from A$100/week (14-day free trial), Ads Growth with a creative director at A$2,997/mo per platform for months 1–3 then A$1,997/mo, and Performance Coaching & Accountability at A$2,997/mo per member for months 1–3 then A$1,997/mo. All prices AUD with no GST added. Ad spend is separate and paid directly to Meta or Google.",
  },
  {
    q: "What's included in Managed Growth Systems?",
    a: "Strategy; the audit, design and build of your follow-up system; end-to-end management of the pipeline, automations, follow-up and nurture; reporting; daily short content plus a weekly longer piece; and A$100/mo usage credits for SMS, AI and phone (not email or ad spend). Usage beyond that is pay-as-you-go at rates shown before you start. Not included: ad spend, ads management or coaching (those are add-ons), unlimited one-to-one time with Growth Monster's founder, and out-of-scope work, which is always quoted first.",
  },
  {
    q: "How do the add-on terms work?",
    a: "Ads Growth and Performance Coaching are month to month for months 1–3 at A$2,997/mo, then A$1,997/mo on a 12-month commitment, then month to month. Each platform or member runs on its own clock from its start date. Ads Management at A$100/week has a 14-day free trial ($0 until day 14), then runs weekly with no lock-in and 7 days' written notice.",
  },
  {
    q: "What if I'm not ready for done-for-you?",
    a: "Start lower on the ladder. The self-audit and Growth Portal are free. The Growth Monster App is A$167/mo with a 30-day trial (app, support portal, custom onboarding and website). A$197/mo adds a weekly group coaching call led by our manager, with Josh joining monthly as a guest, and a monthly performance audit. A paid audit is A$997 once and is credited to Managed month 1 if you start within 30 days of the report. Follow-Up Management and CRO Audit & Testing are A$197/week each.",
  },
  {
    q: "Do you guarantee results?",
    a: "No. We don't offer a results guarantee on any plan. We show you the leak in your own numbers first, and if one extra job a month wouldn't comfortably cover the fee, we'll point you to a smaller rung instead.",
  },
  {
    q: "Is GST added?",
    a: "No. All prices are in Australian dollars and no GST is added — the price shown is the total charged.",
  },
  {
    q: "Do I own the system?",
    a: "Yes. Everything we build lives in your accounts — pipelines, automations and data. For ads, you own the ad account, Page, pixel, audiences and the materials you supply.",
  },
  {
    q: "What would it cost to hire this in-house instead?",
    a: "A growth department needs four seats: a growth operator or manager (indicatively A$95k–A$130k), a media buyer or creative (A$80k–A$110k), an automation and CRM specialist (A$85k–A$115k) and a setter or closer (A$65k–A$85k plus commission). That's roughly A$325,000–A$440,000 a year before superannuation, recruitment fees, software and ramp — or indicatively A$61,000–A$104,000 a year remote from the Philippines, before you design the system and manage the team. Managed Growth Systems needs no extra staff.",
  },
  {
    q: "What is the online growth audit?",
    a: "Six questions across six layers of your growth system — data, acquisition, conversion, CRM, AI and team. It scores each layer out of 100, names the layer holding you back, and gives you the first three fixes. It takes about two minutes and needs no email.",
  },
  {
    q: "How do we get started?",
    a: "Run the free online growth audit or book a Growth Audit call. We'll look at your numbers and tell you which rung fits — including whether Managed Growth Systems makes sense yet.",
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
