import React, { useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Eye,
  MousePointerClick,
  Users,
  ShoppingCart,
  Repeat,
  Wrench,
  Workflow,
  Lightbulb,
  BarChart3,
} from "lucide-react";

interface Metric {
  name: string;
  what: string;
  why: string;
  how: string;
}

interface Stage {
  id: number;
  title: string;
  goal: string;
  icon: React.ReactNode;
  accent: string;
  metrics: Metric[];
}

const STAGES: Stage[] = [
  {
    id: 1,
    title: "Awareness Stage",
    goal: "Attract potential customers to your brand.",
    icon: <Eye className="w-5 h-5" />,
    accent: "text-sky-400",
    metrics: [
      {
        name: "Traffic Volume",
        what: "Total visitors to your website, landing pages, or social channels.",
        why: "Indicates the reach of your marketing efforts.",
        how: "Low traffic: Invest in SEO, paid ads, or viral content. High traffic but low conversions: Fix later stages of the funnel.",
      },
      {
        name: "Impressions",
        what: "Number of times your content (ads, posts) is seen.",
        why: "Measures brand visibility.",
        how: "Low impressions: Increase ad spend, improve SEO, or use trending hashtags.",
      },
      {
        name: "Cost Per Click (CPC)",
        what: "Average cost paid for each click on an ad.",
        why: "Evaluates ad efficiency.",
        how: "High CPC: Refine ad targeting, keywords, or creative.",
      },
      {
        name: "CPM (Cost Per Mille)",
        what: "Cost per 1,000 ad impressions.",
        why: "Helps compare ad platform costs.",
        how: "High CPM: Test cheaper platforms or improve ad relevance.",
      },
    ],
  },
  {
    id: 2,
    title: "Interest Stage",
    goal: "Engage visitors with valuable content.",
    icon: <MousePointerClick className="w-5 h-5" />,
    accent: "text-indigo-400",
    metrics: [
      {
        name: "Click-Through Rate (CTR)",
        what: "% of users who click on a link (e.g., ad, email, CTA).",
        why: "Measures content appeal.",
        how: "Low CTR: A/B test headlines, visuals, or CTAs.",
      },
      {
        name: "Bounce Rate",
        what: "% of visitors leaving your site without interaction.",
        why: "Signals irrelevant content or poor UX.",
        how: "High bounce rate: Improve page load speed, content relevance, or design.",
      },
      {
        name: "Time on Page",
        what: "Average time visitors spend on a page.",
        why: "Indicates content engagement.",
        how: "Low time: Add videos, infographics, or interactive elements.",
      },
      {
        name: "Pages per Session",
        what: "Average number of pages viewed per visit.",
        why: "Shows how well you guide users deeper into the funnel.",
        how: "Low pages/session: Use internal links, personalised recommendations, or pop-ups.",
      },
    ],
  },
  {
    id: 3,
    title: "Consideration Stage",
    goal: "Convert engaged visitors into leads.",
    icon: <Users className="w-5 h-5" />,
    accent: "text-violet-400",
    metrics: [
      {
        name: "Lead Conversion Rate",
        what: "% of visitors who become leads (e.g., sign up, download).",
        why: "Measures lead-generation effectiveness.",
        how: "Low rate: Simplify forms, offer lead magnets (e.g., free templates), or clarify value.",
      },
      {
        name: "Cost Per Lead (CPL)",
        what: "Total ad spend ÷ number of leads generated.",
        why: "Evaluates ROI of lead-gen campaigns.",
        how: "High CPL: Optimise targeting, use retargeting ads, or reduce form fields.",
      },
      {
        name: "Lead Quality Score",
        what: "Rating based on lead demographics/behavior (e.g., email opens, job title).",
        why: "Filters out unqualified leads.",
        how: "Low-quality leads: Tighten targeting criteria or update lead scoring.",
      },
      {
        name: "Email Open Rate & Click Rate",
        what: "% of leads opening emails or clicking links.",
        why: "Measures email campaign effectiveness.",
        how: "Low open rate: Test subject lines, sender names, or send times. Low click rate: Improve email copy, CTAs, or personalisation.",
      },
    ],
  },
  {
    id: 4,
    title: "Conversion Stage",
    goal: "Turn leads into paying customers.",
    icon: <ShoppingCart className="w-5 h-5" />,
    accent: "text-emerald-400",
    metrics: [
      {
        name: "Sales Conversion Rate",
        what: "% of leads making a purchase.",
        why: "Directly impacts revenue.",
        how: "Low rate: Address pricing concerns, simplify checkout, or offer live chat support.",
      },
      {
        name: "Average Order Value (AOV)",
        what: "Revenue ÷ number of orders.",
        why: "Indicates upselling/cross-selling success.",
        how: "Low AOV: Bundle products, offer discounts on bulk purchases, or highlight premium options.",
      },
      {
        name: "Customer Acquisition Cost (CAC)",
        what: "Total marketing spend ÷ number of customers acquired.",
        why: "Determines profitability.",
        how: "High CAC: Focus on retention, refine ad targeting, or reduce overhead costs.",
      },
      {
        name: "Cart Abandonment Rate",
        what: "% of users who add items to cart but don't purchase.",
        why: "Reveals checkout friction.",
        how: "High rate: Offer free shipping, retarget abandoners, or enable guest checkout.",
      },
    ],
  },
  {
    id: 5,
    title: "Retention Stage",
    goal: "Keep customers coming back.",
    icon: <Repeat className="w-5 h-5" />,
    accent: "text-amber-400",
    metrics: [
      {
        name: "Retention Rate",
        what: "% of customers who return within a timeframe (e.g., 30 days).",
        why: "Loyal customers drive long-term revenue.",
        how: "Low retention: Launch loyalty programs, send personalised offers, or improve customer support.",
      },
      {
        name: "Churn Rate",
        what: "% of customers who stop buying.",
        why: "Highlights dissatisfaction.",
        how: "High churn: Survey customers, fix product/service issues, or offer win-back discounts.",
      },
      {
        name: "Customer Lifetime Value (CLV)",
        what: "Total revenue a customer generates over their lifetime.",
        why: "Guides budget allocation for retention vs. acquisition.",
        how: "Low CLV: Upsell subscriptions, encourage referrals, or offer exclusive perks.",
      },
      {
        name: "Net Promoter Score (NPS)",
        what: "Survey asking customers how likely they are to recommend you (0-10 scale).",
        why: "Predicts organic growth via word-of-mouth.",
        how: "Low NPS: Address negative feedback, improve customer experience, or reward promoters.",
      },
      {
        name: "Repeat Purchase Rate",
        what: "% of customers who buy more than once.",
        why: "Indicates brand loyalty.",
        how: "Low rate: Send replenishment reminders, create membership tiers, or share user-generated content.",
      },
    ],
  },
];

const ANALYSIS_STEPS = [
  "Map Metrics to Stages: Identify which stage is underperforming (e.g., high traffic but low conversions = Interest/Consideration issues).",
  "Prioritise Bottlenecks: Fix the biggest drop-off points first (e.g., 70% cart abandonment).",
  "A/B Test Solutions: Experiment with CTAs, pricing, emails, or landing pages.",
  "Track Over Time: Use dashboards (e.g., Google Analytics, HubSpot) to monitor trends.",
  "Compare to Benchmarks: Research industry averages to contextualise your metrics.",
];

const TOOLS = [
  {
    stage: "Awareness",
    tools: "Google Analytics, Facebook Ads Manager, GrowthMonsterApp.",
  },
  {
    stage: "Interest",
    tools: "Microsoft Clarity (heatmaps), GrowthMonsterApp (user behaviour).",
  },
  {
    stage: "Consideration",
    tools: "GrowthMonsterApp (lead tracking), LeadConnector (email analytics).",
  },
  {
    stage: "Conversion",
    tools: "GrowthMonsterApp (sales reports), Stripe (payment analytics).",
  },
  {
    stage: "Retention",
    tools:
      "GrowthMonsterApp (customer cohorts), GrowthMonsterApp (NPS surveys).",
  },
];

export const FunnelMetricsGuide: React.FC = () => {
  const [openStage, setOpenStage] = useState<number | null>(1);

  return (
    <section className="rounded-2xl border border-border bg-card/60 p-5 sm:p-7 shadow-lg">
      <div className="flex items-center gap-2 mb-1">
        <BookOpen className="w-5 h-5 text-primary" />
        <h2 className="text-lg sm:text-xl font-extrabold font-display text-foreground">
          Comprehensive Guide to Funnel Metrics
        </h2>
      </div>
      <p className="text-sm text-muted-foreground mb-5 leading-relaxed max-w-3xl">
        Funnel metrics help you track customer behavior at every stage of their
        journey, identify bottlenecks, and optimise your strategy. Below is a
        breakdown of key metrics for each stage of the funnel, their purpose,
        and actionable steps to improve performance.
      </p>

      {/* Stage breakdowns */}
      <div className="space-y-3">
        {STAGES.map((stage) => {
          const isOpen = openStage === stage.id;
          return (
            <div
              key={stage.id}
              className={`rounded-xl border transition-all ${
                isOpen
                  ? "border-primary/40 bg-primary/5 shadow-md"
                  : "border-border bg-background/40"
              }`}
            >
              <button
                onClick={() => setOpenStage(isOpen ? null : stage.id)}
                className="w-full flex items-center justify-between gap-3 p-4 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 ${stage.accent}`}
                  >
                    {stage.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono font-bold text-muted-foreground">
                        {stage.id}
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-foreground">
                        {stage.title}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      <span className="font-bold text-foreground/80">
                        Goal:
                      </span>{" "}
                      {stage.goal}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1">
                  <div className="space-y-3">
                    {stage.metrics.map((m, i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-border/60 bg-card/80 p-3.5"
                      >
                        <h4 className="text-sm font-bold text-foreground mb-2">
                          {m.name}
                        </h4>
                        <div className="space-y-1.5 text-xs text-muted-foreground leading-relaxed">
                          <p>
                            <span className="font-bold text-foreground/80">
                              What it is:{" "}
                            </span>
                            {m.what}
                          </p>
                          <p>
                            <span className="font-bold text-foreground/80">
                              Why it matters:{" "}
                            </span>
                            {m.why}
                          </p>
                          <p>
                            <span className="font-bold text-foreground/80">
                              How to use it:{" "}
                            </span>
                            {m.how}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* How to Analyse & Act */}
      <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-3">
          <Workflow className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-extrabold text-foreground font-display">
            How to Analyse &amp; Act on Funnel Metrics
          </h3>
        </div>
        <ol className="space-y-2">
          {ANALYSIS_STEPS.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-xs text-foreground/90 leading-relaxed"
            >
              <span className="shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary/15 text-[10px] font-black text-primary border border-primary/30">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Tools to Measure */}
      <div className="mt-4 rounded-xl border border-border bg-background/40 p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-3">
          <Wrench className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-extrabold text-foreground font-display">
            Tools to Measure Funnel Metrics
          </h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {TOOLS.map((t, i) => (
            <div
              key={i}
              className="rounded-lg border border-border/60 bg-card/60 p-3"
            >
              <span className="text-xs font-bold text-primary block mb-1">
                {t.stage}
              </span>
              <span className="text-xs text-muted-foreground leading-relaxed">
                {t.tools}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Example Workflow */}
      <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 className="w-4 h-4 text-amber-400" />
          <h3 className="text-sm font-extrabold text-foreground font-display">
            Example Workflow
          </h3>
        </div>
        <div className="grid sm:grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-3">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-400 block mb-1">
              1. Problem
            </span>
            <p className="text-xs text-foreground/90 leading-relaxed">
              High bounce rate (70%) on a landing page.
            </p>
          </div>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 block mb-1">
              2. Action
            </span>
            <p className="text-xs text-foreground/90 leading-relaxed">
              A/B test page design, simplify copy, add testimonials.
            </p>
          </div>
          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 block mb-1">
              3. Result
            </span>
            <p className="text-xs text-foreground/90 leading-relaxed">
              Bounce rate drops to 45%, lead conversions increase by 20%.
            </p>
          </div>
        </div>
      </div>

      {/* Final Tips */}
      <div className="mt-4 rounded-xl border border-primary/20 bg-card p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h3 className="text-sm font-extrabold text-foreground font-display">
            Final Tips
          </h3>
        </div>
        <ul className="space-y-2 text-xs text-foreground/90 leading-relaxed">
          <li className="flex items-start gap-2">
            <span className="text-primary font-bold shrink-0">•</span>
            <span>
              <span className="font-bold">Holistic View:</span> Don't optimise
              one stage in isolation — align metrics across the funnel.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary font-bold shrink-0">•</span>
            <span>
              <span className="font-bold">Qualitative Data:</span> Pair metrics
              with customer surveys or interviews.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary font-bold shrink-0">•</span>
            <span>
              <span className="font-bold">Automate:</span> Use CRM workflows to
              nurture leads and reduce manual effort.
            </span>
          </li>
        </ul>
        <p className="text-xs text-muted-foreground mt-3 leading-relaxed italic">
          By systematically tracking and acting on these metrics, you'll turn
          data into actionable insights, driving growth at every stage of the
          funnel.
        </p>
      </div>
    </section>
  );
};
