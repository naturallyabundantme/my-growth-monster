import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  FileText,
  Megaphone,
  Target,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";

const BOOKING_URL =
  "https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu";

interface PlanStep {
  title: string;
  goal: string;
  timing: string;
  icon: LucideIcon;
  actions: string[];
  milestone: string;
  metric: string;
}

const PLAN_STEPS: PlanStep[] = [
  {
    title: "Define Your Offer & Ideal Client",
    goal: "Get crystal clear on what you sell, who it is for and the result you deliver.",
    timing: "Days 1–3",
    icon: Target,
    actions: [
      "Write one sentence that describes your core offer and the outcome it delivers.",
      "List the top three problems your ideal client is trying to solve right now.",
      "Define your ideal client: industry, revenue range, role and biggest frustration.",
    ],
    milestone:
      "One offer that everyone on your team can explain in 10 seconds.",
    metric: "Clarity",
  },
  {
    title: "Set Your Baseline Metrics",
    goal: "Measure where you are today so every change you make can be proven.",
    timing: "Days 4–6",
    icon: BarChart3,
    actions: [
      "Pull the last 30 days of data: ad spend, clicks, leads, booked calls, sales and revenue.",
      "Calculate cost per lead, lead-to-sale rate and customer acquisition cost.",
      "Set a target for each number and note the stage of the funnel it belongs to.",
    ],
    milestone: "A single baseline sheet with every funnel number written down.",
    metric: "CPL, Sales Conversion Rate, CAC",
  },
  {
    title: "Build Your Lead Capture Page",
    goal: "Create one focused page with one offer and one clear action.",
    timing: "Days 7–14",
    icon: FileText,
    actions: [
      "Lead with a headline that states the outcome, not the process.",
      "Keep the form short: name and email is enough to start.",
      "Add proof (results, testimonials or case studies) above the form and one clear call to action.",
    ],
    milestone:
      "A live page that visitors can understand and opt into in under 30 seconds.",
    metric: "Lead Conversion Rate",
  },
  {
    title: "Install Automated Follow-Up",
    goal: "Respond to every lead quickly and nurture them until they are ready to buy.",
    timing: "Days 15–21",
    icon: Workflow,
    actions: [
      "Send an instant confirmation message with a booking link.",
      "Build a 5–7 day nurture sequence that shares proof, answers objections and invites a call.",
      "Tag every lead and move them through pipeline stages so nothing gets forgotten.",
    ],
    milestone:
      "Every new lead receives a response automatically within minutes.",
    metric: "Speed to Lead, Show-Up Rate",
  },
  {
    title: "Launch Targeted Traffic",
    goal: "Put your offer in front of the right people with a controlled test budget.",
    timing: "Days 22–30",
    icon: Megaphone,
    actions: [
      "Start with one audience, one offer and one creative angle.",
      "Set a fixed test budget and let it run for at least 7 days before judging results.",
      "Track click-through rate, cost per click and cost per lead for every ad set.",
    ],
    milestone:
      "A live campaign with clean tracking and a weekly results review scheduled.",
    metric: "CTR, CPC, CPM",
  },
  {
    title: "Review, Optimise & Scale",
    goal: "Fix the biggest leak first, then grow what is already working.",
    timing: "Days 31–90",
    icon: TrendingUp,
    actions: [
      "Review your funnel numbers against the baseline every week.",
      "Find the stage with the largest drop-off and change only one variable at a time.",
      "Increase budget on winning campaigns in 20% steps and pause what underperforms.",
    ],
    milestone:
      "A repeatable weekly review that steadily lifts profit, not just leads.",
    metric: "ROI, Customer Lifetime Value, Retention",
  },
];

const PHASES = [
  {
    label: "Days 1–14",
    title: "Foundation",
    description:
      "Clarify your offer, set baseline numbers and build your lead capture page.",
  },
  {
    label: "Days 15–30",
    title: "Automation & Traffic",
    description:
      "Install automated follow-up and launch your first controlled campaign.",
  },
  {
    label: "Days 31–90",
    title: "Optimise & Scale",
    description:
      "Run the weekly growth loop, fix the biggest leak and scale the wins.",
  },
];

const WEEKLY_LOOP = [
  {
    label: "Review",
    detail: "Check this week's numbers against your baseline.",
  },
  { label: "Find", detail: "Identify the single biggest leak in the funnel." },
  {
    label: "Change",
    detail: "Adjust one variable only, so you know what worked.",
  },
  {
    label: "Measure",
    detail: "Give the test enough time and volume to be meaningful.",
  },
  {
    label: "Repeat",
    detail: "Keep the winners, retire what did not work and go again.",
  },
];

const StepCard = ({ step, index }: { step: PlanStep; index: number }) => {
  const Icon = step.icon;
  return (
    <article
      id={`step-${index + 1}`}
      className="scroll-mt-24 rounded-2xl border border-border/60 bg-card/50 p-6 md:p-8 hover:border-primary/30 transition-colors"
    >
      <div className="flex flex-col md:flex-row md:items-start gap-6">
        <div className="flex-shrink-0 flex md:flex-col items-center md:items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-7 h-7 text-primary" />
          </div>
          <span className="text-5xl font-bold text-primary/20 leading-none">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="flex-1">
          <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
            {step.timing}
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-3">{step.title}</h3>
          <p className="text-muted-foreground mb-6">{step.goal}</p>

          <ul className="space-y-3 mb-6">
            {step.actions.map((action) => (
              <li
                key={action}
                className="flex items-start gap-3 text-sm md:text-base"
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>{action}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-secondary/10 border border-border/40 p-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                Milestone
              </p>
              <p className="text-sm">{step.milestone}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                Track
              </p>
              <p className="text-sm">{step.metric}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

const GrowthPlan = () => {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Growth Implementation Plan",
    description:
      "A free, step-by-step growth implementation plan to define your offer, set baseline metrics, capture leads, automate follow-up, launch targeted traffic and scale what works.",
    totalTime: "P90D",
    step: PLAN_STEPS.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.title,
      text: step.goal,
      url: `https://growthmonster.org/growth-plan#step-${i + 1}`,
    })),
  };

  return (
    <div className="w-full bg-background selection:bg-primary/20">
      <SEOHead
        title="Free Growth Implementation Plan | Growth Monster"
        description="Follow this free 6-step growth implementation plan to define your offer, capture leads, automate follow-up and scale what works in 90 days."
        canonical="/growth-plan"
        schemaJson={howToSchema}
      />

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]" />
        <div className="container relative mx-auto px-4 text-center z-10 max-w-4xl">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-8 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
            <Compass className="w-4 h-4 mr-2" />
            Free Resource
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
            Your Step-by-Step{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              Growth Implementation Plan
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            Six clear steps to turn scattered marketing into a predictable
            growth system. Work through them in order, measure every change and
            fix the biggest leak first.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              asChild
              className="rounded-full text-base px-8 py-6 w-full sm:w-auto shadow-[0_0_30px_-5px_hsl(var(--primary))] font-semibold"
            >
              <a href="#step-1">Start Step 1</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="rounded-full text-base px-8 py-6 w-full sm:w-auto font-semibold bg-background/50 backdrop-blur-sm border-primary/20 hover:bg-primary/10 hover:text-primary"
            >
              <a href={BOOKING_URL}>Get Help Implementing</a>
            </Button>
          </div>
        </div>
      </section>

      {/* 90-Day Overview */}
      <section className="py-16 md:py-24 border-b border-border/40 bg-secondary/5">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The 90-Day Overview
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three phases, one clear sequence. Do not skip ahead, because each
              phase relies on the one before it.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PHASES.map((phase) => (
              <div
                key={phase.label}
                className="rounded-2xl border border-border/50 bg-card/50 p-6 flex flex-col"
              >
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
                  {phase.label}
                </div>
                <h3 className="text-xl font-bold mb-3">{phase.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 md:py-24 border-b border-border/40">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Six Steps
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Complete each step, hit the milestone, then move on to the next.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            {PLAN_STEPS.map((step, i) => (
              <StepCard key={step.title} step={step} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Loop */}
      <section className="py-16 md:py-24 border-b border-border/40 bg-secondary/5">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Weekly Growth Loop
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Once your system is live, run this loop every week for compounding
              results.
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {WEEKLY_LOOP.map((item, i) => (
              <li
                key={item.label}
                className="rounded-2xl border border-border/50 bg-card/50 p-5"
              >
                <span className="text-sm font-bold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-bold mt-1 mb-2">{item.label}</h3>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="rounded-3xl bg-primary text-primary-foreground p-8 md:p-12 text-center shadow-xl shadow-primary/20">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Want Us to Build This With You?
            </h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto mb-8">
              Book a free Growth Audit and we will review your numbers, find
              your biggest leak and show you exactly which step to tackle first.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="rounded-full bg-white text-primary hover:bg-white/90 px-8 py-6 text-base font-semibold w-full sm:w-auto"
              >
                <a href={BOOKING_URL}>
                  Book a Growth Audit <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground px-8 py-6 text-base font-semibold w-full sm:w-auto"
              >
                <a href="/diagnostic">Take the Growth Diagnostic</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GrowthPlan;
