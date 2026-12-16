import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Stethoscope,
} from "lucide-react";
import {
  AUDIT_LAYERS,
  computeAuditResult,
  setAuditResult,
} from "@/lib/growthAudit";

const BOOKING_LINK = "#book-session";

export const GrowthBottleneckAudit = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);

  const layer = AUDIT_LAYERS[step];
  const progress = showResult
    ? 100
    : Math.round((step / AUDIT_LAYERS.length) * 100);

  const pick = (score: number) => {
    const next = { ...answers, [layer.id]: score };
    setAnswers(next);
    if (step === AUDIT_LAYERS.length - 1) {
      // Publish to the session store so the growth plan request can attach it.
      setAuditResult(computeAuditResult(next));
      setShowResult(true);
    } else {
      setStep(step + 1);
    }
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
    setShowResult(false);
    setAuditResult(null);
  };

  /* ---------------- Results ---------------- */
  if (showResult) {
    const result = computeAuditResult(answers);
    const bottleneck = result.scored.find((s) => s.id === result.bottleneckId);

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
                <span className={result.health.tone}>
                  {result.health.label.toLowerCase()}
                </span>
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Overall health across the six layers of your machine.
              </p>
            </div>
            <div className="flex items-end gap-1 shrink-0">
              <span className="text-6xl font-extrabold tracking-tight text-foreground font-display">
                {result.overall}
              </span>
              <span className="pb-2 text-lg text-muted-foreground">/100</span>
            </div>
          </div>

          <div className="space-y-3 mb-9">
            {result.scored.map((s) => {
              const isBottleneck =
                result.hasBottleneck && s.id === result.bottleneckId;
              return (
                <div key={s.id} className="flex items-center gap-3">
                  <s.icon
                    className={
                      isBottleneck
                        ? "h-4 w-4 shrink-0 text-destructive"
                        : "h-4 w-4 shrink-0 text-primary"
                    }
                  />
                  <span className="w-40 shrink-0 text-xs font-medium text-foreground sm:text-sm">
                    {s.label}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary/20">
                    <div
                      className={
                        isBottleneck
                          ? "h-full rounded-full bg-destructive/70"
                          : "h-full rounded-full bg-primary"
                      }
                      style={{ width: `${Math.max(s.pct, 4)}%` }}
                    />
                  </div>
                  <span className="w-9 shrink-0 text-right font-mono text-xs text-muted-foreground">
                    {s.pct}%
                  </span>
                </div>
              );
            })}
          </div>

          {result.hasBottleneck ? (
            <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 md:p-7">
              <div className="mb-3 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <span className="font-mono text-xs uppercase tracking-widest text-destructive">
                  Your bottleneck
                </span>
              </div>
              <h4 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                {result.bottleneckTitle}
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground mb-5">
                {result.bottleneckWhy}
              </p>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground">
                Fix this first
              </p>
              <ul className="space-y-2.5">
                {result.fixes.map((fix) => (
                  <li key={fix} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="leading-relaxed text-foreground">
                      {fix}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-destructive/20 pt-3 text-xs text-muted-foreground">
                Built in the program:{" "}
                <span className="font-semibold text-foreground">
                  {result.bottleneckPhase}
                </span>
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6 md:p-7">
              <div className="mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-mono text-xs uppercase tracking-widest text-primary">
                  No critical bottleneck
                </span>
              </div>
              <h4 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                {result.bottleneckTitle}
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground mb-5">
                {result.bottleneckWhy}
              </p>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground">
                Next move
              </p>
              <ul className="space-y-2.5">
                {result.fixes.map((fix) => (
                  <li key={fix} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="leading-relaxed text-foreground">
                      {fix}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-primary/20 pt-3 text-xs text-muted-foreground">
                Thinnest layer:{" "}
                <span className="font-semibold text-foreground">
                  {result.bottleneckLabel}
                </span>{" "}
                · built in{" "}
                <span className="font-semibold text-foreground">
                  {result.bottleneckPhase}
                </span>
              </p>
            </div>
          )}

          {result.secondaryLabels.length > 0 && (
            <p className="mt-5 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                Also constraining you:
              </span>{" "}
              {result.secondaryLabels.slice(0, 2).join(" and ")}. Fix the
              bottleneck first — the rest get easier once the flow is unblocked.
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
              <a href="#build-plan">Get your growth plan</a>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            {result.hasBottleneck
              ? `Your audit results are attached to the plan request — we'll map the machine around ${bottleneck?.label.toLowerCase()} first.`
              : "Your audit results are attached to the plan request — we'll map the capacity plan around your thinnest layer first."}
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
              Question {step + 1} of {AUDIT_LAYERS.length}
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
