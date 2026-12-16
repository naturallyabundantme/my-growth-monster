import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Activity,
  Database,
  Magnet,
  MousePointerClick,
  Workflow,
  Bot,
  Users,
  AlertTriangle,
  CheckCircle2,
  Stethoscope,
} from "lucide-react";

const BOOKING_LINK =
  "https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu";

interface AuditLayer {
  id: string;
  label: string;
  icon: typeof Database;
  question: string;
  options: { label: string; score: number }[];
  bottleneck: { title: string; why: string; fixes: string[] };
}

const LAYERS: AuditLayer[] = [
  {
    id: "data",
    label: "Data & attribution",
    icon: Database,
    question:
      "When a new lead comes in, can you trace it back to the exact ad, page or post that created it?",
    options: [
      { label: "Yes — every lead is attributed to the dollar that bought it", score: 3 },
      { label: "Mostly — we know the channel, not the exact source", score: 2 },
      { label: "Roughly — we go on gut feel", score: 1 },
      { label: "No — we have no idea what's actually working", score: 0 },
    ],
    bottleneck: {
      title: "You're flying blind on attribution",
      why: "Without clean tracking you can't tell which channel, offer or creative produces revenue — so every budget decision is a guess and every win is hard to repeat.",
      fixes: [
        "Put UTMs, call tracking and a CRM source field on every single lead",
        "Report on cost per booked call and cost per closed deal, not clicks",
        "Tag every campaign to a revenue outcome before you spend another dollar",
      ],
    },
  },
  {
    id: "acquisition",
    label: "Acquisition engine",
    icon: Magnet,
    question: "How predictable are new qualified conversations each week?",
    options: [
      { label: "Very — we know our numbers and can dial them up", score: 3 },
      { label: "Fairly — but it swings month to month", score: 2 },
      { label: "Unpredictable — mostly word of mouth and referrals", score: 1 },
      { label: "We're not generating enough at all", score: 0 },
    ],
    bottleneck: {
      title: "Your pipeline isn't filling predictably",
      why: "If new conversations arrive by luck, revenue swings with them. Growth needs a repeatable acquisition engine, not a good month.",
      fixes: [
        "Lock one proven offer and one primary channel before adding more",
        "Build creative and landing page variants and test them weekly",
        "Set a target cost per qualified conversation and hold the channel to it",
      ],
    },
  },
  {
    id: "conversion",
    label: "Conversion & follow-up",
    icon: MousePointerClick,
    question: "How fast does a brand-new lead hear from you?",
    options: [
      { label: "Under 60 seconds — fully automated", score: 3 },
      { label: "Same day, but someone has to remember", score: 2 },
      { label: "Within a day or two", score: 1 },
      { label: "Whenever someone gets around to it", score: 0 },
    ],
    bottleneck: {
      title: "Leads are going cold before they convert",
      why: "Speed-to-lead is the cheapest growth lever you own. Every hour of delay cuts the chance of a real conversation, and paid leads you never call are pure waste.",
      fixes: [
        "Automate first contact under 60 seconds — SMS, email and a task",
        "Add a 7-touch follow-up sequence that runs without anyone remembering",
        "Track show rate and follow-up rate weekly, not just lead count",
      ],
    },
  },
  {
    id: "crm",
    label: "CRM & pipeline ops",
    icon: Workflow,
    question:
      "If your best salesperson left tomorrow, would the pipeline still run?",
    options: [
      { label: "Yes — every deal and next step lives in the system", score: 3 },
      { label: "Mostly — a few things live in their head", score: 2 },
      { label: "No — a lot depends on that one person", score: 1 },
      { label: "There isn't a real pipeline to speak of", score: 0 },
    ],
    bottleneck: {
      title: "Your pipeline lives in people's heads",
      why: "When the process depends on one person, growth stops the moment they're busy, sick or gone. That's the difference between a growth system and a growth machine.",
      fixes: [
        "Define pipeline stages with clear exit criteria for each one",
        "Automate stage movement, tasks and handoffs inside the CRM",
        "Make the CRM the only place a deal is allowed to live",
      ],
    },
  },
  {
    id: "ai",
    label: "AI agents & reporting",
    icon: Bot,
    question: "How do you decide what to fix next?",
    options: [
      { label: "A weekly numbers review with ranked priorities", score: 3 },
      { label: "Monthly, when something feels off", score: 2 },
      { label: "Whoever shouts loudest, or the newest idea", score: 1 },
      { label: "We don't review anything", score: 0 },
    ],
    bottleneck: {
      title: "You're deciding on instinct, not numbers",
      why: "Without a weekly numbers review you fix whatever feels loudest, effort spreads thin, and nothing compounds. The machine can't self-improve if nobody reads the dials.",
      fixes: [
        "One dashboard, five numbers, reviewed every Monday",
        "Rank every fix by revenue impact before starting any of them",
        "Let AI agents handle qualification, follow-up and reporting summaries",
      ],
    },
  },
  {
    id: "team",
    label: "Team & SOPs",
    icon: Users,
    question:
      "Is your growth work documented well enough that someone new could run it?",
    options: [
      { label: "Yes — SOPs, recorded training and a certified team", score: 3 },
      { label: "Some processes are written down", score: 2 },
      { label: "It's all in one person's head", score: 1 },
      { label: "Nothing is documented", score: 0 },
    ],
    bottleneck: {
      title: "The machine depends on you",
      why: "Undocumented growth work can't be delegated, trained or improved — which is exactly why owners stay stuck inside the day-to-day instead of running the business.",
      fixes: [
        "Document the ten processes that produce revenue, then record walkthroughs",
        "Hire to a scorecard, not a job description, and certify before handover",
        "Move ownership to your team with weekly 1-1s on the numbers",
      ],
    },
  },
];

const healthLabel = (pct: number) => {
  if (pct >= 80) return { label: "Strong", tone: "text-primary" };
  if (pct >= 60) return { label: "Solid", tone: "text-primary" };
  if (pct >= 40) return { label: "Leaking", tone: "text-foreground" };
  return { label: "Critical", tone: "text-destructive" };
};

export const GrowthBottleneckAudit = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);

  const layer = LAYERS[step];
  const progress = showResult
    ? 100
    : Math.round((step / LAYERS.length) * 100);

  const pick = (score: number) => {
    const next = { ...answers, [layer.id]: score };
    setAnswers(next);
    if (step === LAYERS.length - 1) {
      setShowResult(true);
    } else {
      setStep(step + 1);
    }
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
    setShowResult(false);
  };

  /* ---------------- Results ---------------- */
  if (showResult) {
    const scored = LAYERS.map((l) => ({
      layer: l,
      score: answers[l.id] ?? 0,
    }));
    const overall = Math.round(
      (scored.reduce((sum, s) => sum + s.score, 0) /
        (LAYERS.length * 3)) *
        100,
    );
    const ranked = [...scored].sort((a, b) => a.score - b.score);
    const bottleneck = ranked[0].layer;
    const secondary = ranked.slice(1).filter((s) => s.score <= 1);
    const health = healthLabel(overall);

    return (
      <div className="mx-auto max-w-4xl">
        <div className="rounded-3xl border-2 border-primary/30 bg-card p-7 md:p-10 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary mb-4">
                <Activity className="h-3.5 w-3.5" /> Audit complete
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground font-display">
                Your growth machine is{" "}
                <span className={health.tone}>{health.label.toLowerCase()}</span>
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Overall health across the six layers of your machine.
              </p>
            </div>
            <div className="flex items-end gap-1 shrink-0">
              <span className="text-6xl font-extrabold tracking-tight text-foreground font-display">
                {overall}
              </span>
              <span className="pb-2 text-lg text-muted-foreground">/100</span>
            </div>
          </div>

          <div className="space-y-3 mb-9">
            {scored.map(({ layer: l, score }) => {
              const pct = Math.round((score / 3) * 100);
              const isBottleneck = l.id === bottleneck.id;
              return (
                <div key={l.id} className="flex items-center gap-3">
                  <l.icon
                    className={
                      isBottleneck
                        ? "h-4 w-4 shrink-0 text-destructive"
                        : "h-4 w-4 shrink-0 text-primary"
                    }
                  />
                  <span className="w-40 shrink-0 text-xs font-medium text-foreground sm:text-sm">
                    {l.label}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary/20">
                    <div
                      className={
                        isBottleneck
                          ? "h-full rounded-full bg-destructive/70"
                          : "h-full rounded-full bg-primary"
                      }
                      style={{ width: `${Math.max(pct, 4)}%` }}
                    />
                  </div>
                  <span className="w-9 shrink-0 text-right font-mono text-xs text-muted-foreground">
                    {pct}%
                  </span>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 md:p-7">
            <div className="mb-3 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <span className="font-mono text-xs uppercase tracking-widest text-destructive">
                Your bottleneck
              </span>
            </div>
            <h4 className="text-xl md:text-2xl font-bold text-foreground mb-2">
              {bottleneck.bottleneck.title}
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground mb-5">
              {bottleneck.bottleneck.why}
            </p>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground">
              Fix this first
            </p>
            <ul className="space-y-2.5">
              {bottleneck.bottleneck.fixes.map((fix) => (
                <li key={fix} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="leading-relaxed text-foreground">{fix}</span>
                </li>
              ))}
            </ul>
          </div>

          {secondary.length > 0 && (
            <p className="mt-5 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                Also constraining you:
              </span>{" "}
              {secondary
                .slice(0, 2)
                .map((s) => s.layer.label)
                .join(" and ")}
              . Fix the bottleneck first — the rest get easier once the flow is
              unblocked.
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              asChild
              className="w-full rounded-full py-6 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))] transition-all hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] sm:w-auto"
            >
              <a href={BOOKING_LINK}>
                Book a Growth Audit session
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="w-full rounded-full border-primary/30 py-6 text-base font-semibold hover:bg-primary/10 hover:text-primary sm:w-auto"
            >
              <a href="#build-plan">Get your build plan</a>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            The session is free. We'll walk the bottleneck with you and map the
            machine we'd build to remove it.
          </p>

          <button
            onClick={reset}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <RotateCcw className="h-4 w-4" /> Retake the audit
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- Question flow ---------------- */
  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-3xl border border-border/60 bg-card p-7 md:p-10 shadow-2xl">
        <div className="mb-7">
          <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span>
              Question {step + 1} of {LAYERS.length}
            </span>
            <span className="text-primary">{layer.label}</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-primary/15">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${Math.max(progress, 4)}%` }}
            />
          </div>
        </div>

        <div className="mb-7 flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <layer.icon className="h-5 w-5 text-primary" />
          </div>
          <h3 className="text-xl md:text-2xl font-bold leading-snug text-foreground font-display">
            {layer.question}
          </h3>
        </div>

        <div className="space-y-2.5">
          {layer.options.map((opt) => (
            <button
              key={opt.label}
              onClick={() => pick(opt.score)}
              className="group flex w-full items-center justify-between gap-4 rounded-xl border border-border/60 bg-secondary/5 px-4 py-3.5 text-left transition-all hover:border-primary/50 hover:bg-primary/5"
            >
              <span className="text-sm font-medium leading-relaxed text-foreground">
                {opt.label}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => setStep(Math.max(step - 1, 0))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary disabled:pointer-events-none disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <span className="text-xs text-muted-foreground">
            No email required
          </span>
        </div>
      </div>
    </div>
  );
};

export const GrowthBottleneckAuditSection = () => (
  <section
    id="growth-audit"
    className="scroll-mt-24 border-b border-border/40 py-16 md:py-24"
  >
    <div className="container mx-auto max-w-6xl px-4">
      <div className="mb-12 text-center">
        <span className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          <Stethoscope className="mr-2 h-3.5 w-3.5" /> Online growth audit
        </span>
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl lg:text-5xl">
          Find the bottleneck in{" "}
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            your growth machine
          </span>
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Six questions, two minutes. You'll see which layer of your machine is
          capping growth, what to fix first — and you can book a free audit
          session to walk it through with us.
        </p>
      </div>

      <GrowthBottleneckAudit />

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Prefer to talk it through?{" "}
        <a
          href={BOOKING_LINK}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Book a free Growth Audit session
        </a>
      </p>
    </div>
  </section>
);
