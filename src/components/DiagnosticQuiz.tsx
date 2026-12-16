import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  ArrowRight,
  RotateCcw,
  Sparkles,
  Rocket,
  Compass,
  CheckCircle2,
} from "lucide-react";
import {
  LEAD_GEN_OFFER_URL,
  AUTOMATION_OFFER_URL,
  REAL_ESTATE_LEADS_URL,
  MANAGED_AGENTS_URL,
  MEMBERSHIP_URL,
} from "@/lib/utm";
import { trackDiagnosticResult } from "@/lib/tracking";

interface AnswerOption {
  label: string;
  scores: Record<string, number>;
}

interface Question {
  id: string;
  title: string;
  subtitle?: string;
  options: AnswerOption[];
}

interface Offer {
  name: string;
  tagline: string;
  description: string;
  cta: string;
  href: string;
  external?: boolean;
}

const QUESTIONS: Question[] = [
  {
    id: "stage",
    title: "Where are you in your business journey?",
    subtitle: "There's no wrong answer — just where you are right now.",
    options: [
      {
        label: "Just starting out",
        scores: {
          "growth-audit": 3,
          roadmap: 2,
          "custom-website": 2,
          "intro-pricing": 2,
          membership: 2,
        },
      },
      {
        label: "Early stage — some revenue, still figuring things out",
        scores: {
          "growth-audit": 2,
          roadmap: 2,
          challenge: 3,
          membership: 2,
        },
      },
      {
        label: "Established — consistent revenue, ready to scale",
        scores: {
          accelerator: 3,
          "funnel-audit": 2,
          "ad-audit": 2,
          "lead-gen": 2,
          "growth-system": 2,
        },
      },
      {
        label: "Scaling fast — strong revenue, need better systems",
        scores: {
          accelerator: 3,
          saas: 3,
          "lead-gen": 2,
          "growth-system": 2,
          "managed-agents": 2,
        },
      },
    ],
  },
  {
    id: "challenge",
    title: "What's your biggest challenge right now?",
    options: [
      {
        label: "Not getting enough leads",
        scores: {
          "ad-audit": 3,
          challenge: 2,
          "growth-audit": 1,
          "lead-gen": 2,
        },
      },
      {
        label: "Getting leads but they're not converting",
        scores: {
          "funnel-audit": 3,
          "growth-audit": 2,
          "growth-system": 1,
        },
      },
      {
        label: "Drowning in manual work and follow-up",
        scores: { saas: 3, accelerator: 1, "growth-system": 2 },
      },
      {
        label: "No clear strategy or plan",
        scores: { roadmap: 3, "growth-audit": 2 },
      },
      {
        label: "Need a proper website",
        scores: { "custom-website": 3 },
      },
    ],
  },
  {
    id: "revenue",
    title: "What's your current monthly revenue?",
    subtitle: "This helps us match you with offers that fit your budget.",
    options: [
      {
        label: "Pre-revenue / just starting",
        scores: {
          "growth-audit": 3,
          challenge: 2,
          "intro-pricing": 2,
          membership: 2,
        },
      },
      {
        label: "$1k – $5k",
        scores: {
          roadmap: 2,
          challenge: 2,
          "growth-audit": 1,
          membership: 2,
        },
      },
      {
        label: "$5k – $25k",
        scores: {
          accelerator: 2,
          "funnel-audit": 2,
          "ad-audit": 2,
          "lead-gen": 2,
          "growth-system": 2,
        },
      },
      {
        label: "$25k+",
        scores: {
          accelerator: 3,
          saas: 2,
          "lead-gen": 2,
          "growth-system": 2,
          "managed-agents": 2,
        },
      },
    ],
  },
  {
    id: "ads",
    title: "Are you running paid ads?",
    options: [
      {
        label: "No, not yet",
        scores: {
          "growth-audit": 2,
          roadmap: 1,
          "custom-website": 1,
        },
      },
      {
        label: "Yes, but not sure if they're working",
        scores: { "ad-audit": 3, "lead-gen": 1 },
      },
      {
        label: "Yes, and they're profitable — want more",
        scores: {
          accelerator: 2,
          "ad-audit": 1,
          "lead-gen": 2,
          "managed-agents": 1,
        },
      },
      {
        label: "No, I focus on organic content",
        scores: { "funnel-audit": 2, challenge: 1 },
      },
    ],
  },
  {
    id: "priority",
    title: "What would help you most right now?",
    options: [
      {
        label: "A clear 90-day growth plan",
        scores: { roadmap: 3 },
      },
      {
        label: "More qualified leads",
        scores: { "ad-audit": 2, challenge: 1, "lead-gen": 2 },
      },
      {
        label: "Automating my CRM & follow-up",
        scores: { saas: 3, "growth-system": 1 },
      },
      {
        label: "Finding & fixing my funnel's biggest leak",
        scores: { "funnel-audit": 3 },
      },
      {
        label: "Having everything built for me",
        scores: {
          accelerator: 3,
          "lead-gen": 2,
          "growth-system": 2,
          "managed-agents": 1,
        },
      },
    ],
  },
];

const OFFERS: Record<string, Offer> = {
  "growth-audit": {
    name: "Growth Audit",
    tagline: "Free 1-Hour Diagnostic Session",
    description:
      "A focused diagnostic on what's stopping your growth. We review your funnel from click to close and build a clear path forward — completely free.",
    cta: "Book Your Growth Audit",
    href: "/growth-audit",
  },
  roadmap: {
    name: "Growth Roadmap",
    tagline: "Your 90-Day Growth Blueprint",
    description:
      "A guided session to map your 3 pillars, define your goals, assign KPIs, and build a 90-day plan you can execute immediately.",
    cta: "Build Your Roadmap",
    href: "/roadmap-optin",
  },
  challenge: {
    name: "Client Growth Challenge",
    tagline: "5-Day Sprint to More Clients",
    description:
      "A focused 5-day challenge to kickstart your client acquisition with proven daily actions and accountability.",
    cta: "Join the Challenge",
    href: "/challenge-optin",
  },
  "ad-audit": {
    name: "Ad Performance Audit",
    tagline: "Keep, Monitor, or Kill Your Ads",
    description:
      "Upload your ad performance CSV and instantly see which ads to keep, which to monitor, and which to kill — based on your target KPIs.",
    cta: "Audit Your Ads",
    href: "/ad-audit-optin",
  },
  "funnel-audit": {
    name: "Funnel Audit",
    tagline: "Find Your Biggest Funnel Leak",
    description:
      "Track every stage of your funnel — from ad clicks to closed deals — and get prioritised recommendations for maximum ROI.",
    cta: "Audit Your Funnel",
    href: "/funnel-audit-optin",
  },
  accelerator: {
    name: "My Growth Monster",
    tagline: "Your Self-Improving In-House Growth Machine",
    description:
      "Our 6-month program where we architect and engineer your growth machine, hire and train your team, then keep improving it with them.",
    cta: "Explore My Growth Monster",
    href: "/my-growth-monster",
  },
  "custom-website": {
    name: "Custom Website",
    tagline: "Free With Any Subscription — From $7/mo",
    description:
      "Get a custom-built website included with your Growth Monster subscription. Starting at just $7/month.",
    cta: "Get Your Website",
    href: "/custom-website",
  },
  saas: {
    name: "Growth App",
    tagline: "Your All-in-One Growth Platform",
    description:
      "CRM, automations, pipelines, and analytics in one platform built specifically for service-based business growth.",
    cta: "Explore the Growth App",
    href: "/saas",
  },
  "intro-pricing": {
    name: "Intro Pricing",
    tagline: "Start From Just $7/Month",
    description:
      "Get started with Growth Monster at intro pricing — the Tester plan is just $7/mo and the Starter plan is $27/mo.",
    cta: "View Intro Pricing",
    href: "/intro-pricing-optin",
  },
  "lead-gen": {
    name: "Lead Generation",
    tagline: "Done-For-You Profitable Leads",
    description:
      "We build and run your lead generation engine — profitable leads delivered to your pipeline so you can focus on closing.",
    cta: "Explore Lead Generation",
    href: LEAD_GEN_OFFER_URL,
    external: true,
  },
  "growth-system": {
    name: "Growth System",
    tagline: "Your Automated Growth Machine",
    description:
      "A complete done-for-you automation system — CRM, follow-up sequences, pipelines, and integrations built and managed for you.",
    cta: "Explore the Growth System",
    href: AUTOMATION_OFFER_URL,
    external: true,
  },
  "managed-agents": {
    name: "Managed Agents",
    tagline: "AI Agents Running Your Growth",
    description:
      "Let our managed AI agents handle lead outreach, follow-up, and scheduling so your team stays focused on revenue.",
    cta: "Explore Managed Agents",
    href: MANAGED_AGENTS_URL,
    external: true,
  },
  "real-estate": {
    name: "Real Estate Pay Per Deal",
    tagline: "Pay Only For Closed Deals",
    description:
      "Exclusive real estate leads on a pay-per-deal basis — you only pay when deals close. Built for agents who want results, not risk.",
    cta: "Explore Pay Per Deal",
    href: REAL_ESTATE_LEADS_URL,
    external: true,
  },
  membership: {
    name: "Growth Membership",
    tagline: "Community, Training & Tools",
    description:
      "Join the Growth Monster membership for community support, training, templates, and the tools to build your growth machine yourself.",
    cta: "Join the Membership",
    href: MEMBERSHIP_URL,
    external: true,
  },
};

export const DiagnosticQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<number | null>(null);

  const totalSteps = QUESTIONS.length;
  const isWelcome = step === 0;
  const isResults = step > totalSteps;
  const currentQuestion = !isWelcome && !isResults ? QUESTIONS[step - 1] : null;

  const calculateScores = (): Record<string, number> => {
    const s: Record<string, number> = {};
    for (const [qId, optIdx] of Object.entries(answers)) {
      const q = QUESTIONS.find((qq) => qq.id === qId);
      if (!q) continue;
      const opt = q.options[optIdx];
      if (!opt) continue;
      for (const [offerId, pts] of Object.entries(opt.scores)) {
        s[offerId] = (s[offerId] || 0) + pts;
      }
    }
    return s;
  };

  const handleAnswer = (optionIndex: number) => {
    if (!currentQuestion) return;
    setAnswers({ ...answers, [currentQuestion.id]: optionIndex });
    setSelected(optionIndex);
    setTimeout(() => {
      setStep(step + 1);
      setSelected(null);
    }, 250);
  };

  const goBack = () => {
    const prevStep = step - 1;
    if (prevStep <= 0) {
      setStep(0);
      setSelected(null);
      return;
    }
    setStep(prevStep);
    const prevQuestion = QUESTIONS[prevStep - 1];
    if (prevQuestion && answers[prevQuestion.id] !== undefined) {
      setSelected(answers[prevQuestion.id]);
    } else {
      setSelected(null);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setSelected(null);
  };

  /* Welcome screen */
  if (isWelcome) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,hsl(var(--primary)/0.12),transparent)] pointer-events-none" />
        <div className="max-w-2xl text-center relative z-10">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-8 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            <Compass className="w-4 h-4 mr-2" />
            Growth Monster Diagnostic
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-foreground">
            Find Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              Perfect Growth Fit
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl mx-auto">
            Answer 5 quick questions about your business and goals, and we'll
            match you with the Growth Monster offer that fits where you are
            right now.
          </p>
          <Button
            size="lg"
            onClick={() => setStep(1)}
            className="rounded-full text-base px-8 py-6 shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
          >
            Start the Quiz
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> Takes 60 seconds
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> No email
              required
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> Personalised
              results
            </span>
          </div>
        </div>
      </div>
    );
  }

  /* Results screen */
  if (isResults) {
    const scores = calculateScores();
    const results = Object.entries(scores)
      .filter(([id]) => OFFERS[id])
      .sort((a, b) => b[1] - a[1]);
    const top = results[0];
    const secondary = results.slice(1, 4);
    const topOffer = top ? OFFERS[top[0]] : null;

    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,hsl(var(--primary)/0.12),transparent)] pointer-events-none" />
        <div className="max-w-3xl w-full relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6 shadow-[0_0_30px_-8px_hsl(var(--primary))]">
              <Rocket className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-foreground">
              Your Recommended{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Growth Path
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Based on where you are and what you want to achieve, here's the
              offer we'd start with.
            </p>
          </div>

          {topOffer && (
            <div className="rounded-3xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent p-8 md:p-10 mb-8 shadow-lg">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" /> Best Match
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">
                {topOffer.name}
              </h2>
              <p className="text-primary font-semibold mb-4">
                {topOffer.tagline}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8 max-w-2xl">
                {topOffer.description}
              </p>
              <Button
                asChild
                size="lg"
                className="rounded-full text-base px-8 py-6 font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))]"
              >
                <a
                  href={topOffer.href}
                  onClick={() =>
                    trackDiagnosticResult(top[0], topOffer.name, topOffer.href)
                  }
                  {...(topOffer.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {topOffer.cta}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          )}

          {secondary.length > 0 && (
            <div className="mb-12">
              <h3 className="text-lg font-bold text-foreground mb-6 text-center">
                Also Worth Exploring
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {secondary.map(([id]) => {
                  const offer = OFFERS[id];
                  return (
                    <a
                      key={id}
                      href={offer.href}
                      onClick={() =>
                        trackDiagnosticResult(id, offer.name, offer.href)
                      }
                      {...(offer.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="block p-6 rounded-2xl bg-secondary/5 border border-border/50 hover:border-primary/30 hover:bg-secondary/10 transition-all group"
                    >
                      <h4 className="font-bold mb-1 text-foreground group-hover:text-primary transition-colors">
                        {offer.name}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        {offer.tagline}
                      </p>
                      <span className="text-sm font-semibold text-primary inline-flex items-center gap-1">
                        Learn more{" "}
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Still not sure? Book a free Growth Audit and we'll help you
              decide.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="outline" className="rounded-full px-6">
                <a
                  href="/growth-audit"
                  onClick={() =>
                    trackDiagnosticResult(
                      "growth-audit-fallback",
                      "Book a Growth Audit",
                      "/growth-audit",
                    )
                  }
                >
                  Book a Growth Audit
                </a>
              </Button>
              <Button
                variant="ghost"
                onClick={reset}
                className="rounded-full text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="mr-2 h-4 w-4" /> Retake Quiz
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* Question screen */
  const progress = (step / totalSteps) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,hsl(var(--primary)/0.08),transparent)] pointer-events-none" />
      <div className="max-w-2xl w-full relative z-10">
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-muted-foreground">
              Question {step} of {totalSteps}
            </span>
            <span className="text-sm text-muted-foreground">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {currentQuestion && (
          <div
            key={step}
            className="animate-in fade-in slide-in-from-bottom-4 duration-300"
          >
            <h2 className="text-2xl md:text-4xl font-bold mb-3 tracking-tight text-foreground">
              {currentQuestion.title}
            </h2>
            {currentQuestion.subtitle && (
              <p className="text-base text-muted-foreground mb-8">
                {currentQuestion.subtitle}
              </p>
            )}

            <div className="space-y-3">
              {currentQuestion.options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 group ${
                    selected === i
                      ? "border-primary bg-primary/10 scale-[0.99]"
                      : "border-border/50 bg-secondary/5 hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-medium text-foreground pr-4">
                      {option.label}
                    </span>
                    <ArrowRight
                      className={`w-5 h-5 flex-shrink-0 transition-all ${
                        selected === i
                          ? "text-primary"
                          : "text-muted-foreground/40 group-hover:text-primary/60 group-hover:translate-x-1"
                      }`}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step >= 1 && (
          <div className="mt-10 text-center">
            <Button
              variant="ghost"
              onClick={goBack}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
