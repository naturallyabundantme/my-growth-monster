import { useState } from "react";
import { ArrowLeft, ArrowRight, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  RETENTION_OPTIONS,
  SPEED_OPTIONS,
  computeAuditResult,
  setAuditResult,
  type AuditResult,
} from "@/lib/growthAudit";
import { STAGE_QUESTIONS } from "@/lib/stageFinder";
import {
  AuditNumbersStep,
  type NumberKey,
} from "@/components/mgm/audit/AuditNumbersStep";
import { AuditStageStep } from "@/components/mgm/audit/AuditStageStep";
import { AuditResultCard } from "@/components/mgm/audit/AuditResultCard";

type Step =
  | {
      kind: "stage";
      tag: string;
      title: string;
      question: (typeof STAGE_QUESTIONS)[number];
    }
  | { kind: "numbers"; tag: string; title: string }
  | { kind: "speed"; tag: string; title: string }
  | { kind: "retention"; tag: string; title: string };

/* Stage questions first, so nothing is recommended before we know where they
   are on the ladder and what it's costing them. Then the numbers. */
const STEPS: Step[] = [
  ...STAGE_QUESTIONS.map((question) => ({
    kind: "stage" as const,
    tag: question.tag,
    title: question.title,
    question,
  })),
  {
    kind: "numbers",
    tag: "Your numbers",
    title: "Last month, from enquiry to customer",
  },
  {
    kind: "speed",
    tag: "Speed to reply",
    title: "How fast does a new enquiry hear from you?",
  },
  {
    kind: "retention",
    tag: "Repeat & referral",
    title: "What happens after someone becomes a customer?",
  },
];

/* Free self-audit: find the stage, then the tightest constraint from click to close. */
export const GrowthBottleneckAudit = () => {
  const [step, setStep] = useState(0);
  const [stageAnswers, setStageAnswers] = useState<Record<string, string>>({});
  const [numbers, setNumbers] = useState<Partial<Record<NumberKey, string>>>(
    {},
  );
  const [choices, setChoices] = useState<{
    speed?: number;
    retention?: number;
  }>({});
  const [result, setResult] = useState<AuditResult | null>(null);

  const finish = (nextChoices: typeof choices) => {
    const answers: Record<string, number> = {};
    for (const [k, v] of Object.entries(numbers)) {
      if (v !== undefined && v.trim() !== "" && Number(v) >= 0)
        answers[k] = Number(v);
    }
    if (nextChoices.speed !== undefined) answers.speed = nextChoices.speed;
    if (nextChoices.retention !== undefined)
      answers.retention = nextChoices.retention;
    const computed = computeAuditResult(answers, stageAnswers);
    setAuditResult(computed); // attaches to the growth plan request
    setResult(computed);
  };

  const pickStage = (questionId: string, optionId: string) => {
    setStageAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    setStep(step + 1);
  };

  const pick = (key: "speed" | "retention", score: number) => {
    const next = { ...choices, [key]: score };
    setChoices(next);
    if (key === "retention") finish(next);
    else setStep(step + 1);
  };

  const reset = () => {
    setStageAnswers({});
    setNumbers({});
    setChoices({});
    setStep(0);
    setResult(null);
    setAuditResult(null);
  };

  if (result) return <AuditResultCard result={result} onReset={reset} />;

  const current = STEPS[step];
  const options = current.kind === "speed" ? SPEED_OPTIONS : RETENTION_OPTIONS;
  const progress = Math.round((step / STEPS.length) * 100);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-3xl border border-border/60 bg-card p-7 shadow-2xl md:p-10">
        <div className="mb-7">
          <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span>
              Step {step + 1} of {STEPS.length}
            </span>
            <span className="text-primary">{current.tag}</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-primary/15">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${Math.max(progress, 4)}%` }}
            />
          </div>
        </div>

        <h3 className="mb-6 font-display text-xl font-bold leading-snug text-foreground md:text-2xl">
          {current.title}
        </h3>

        {current.kind === "stage" ? (
          <AuditStageStep
            question={current.question}
            value={stageAnswers[current.question.id]}
            onPick={(optionId) => pickStage(current.question.id, optionId)}
          />
        ) : current.kind === "numbers" ? (
          <>
            <AuditNumbersStep
              values={numbers}
              onChange={(k, v) => setNumbers((prev) => ({ ...prev, [k]: v }))}
            />
            <Button
              size="lg"
              onClick={() => setStep(step + 1)}
              className="mt-7 w-full rounded-full py-6 text-base font-semibold sm:w-auto"
            >
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </>
        ) : (
          <div className="space-y-2.5">
            {options.map((opt) => (
              <button
                key={opt.label}
                onClick={() =>
                  pick(
                    current.kind === "speed" ? "speed" : "retention",
                    opt.score,
                  )
                }
                className="group flex w-full items-center justify-between gap-4 rounded-xl border border-border/60 bg-secondary/5 px-4 py-3.5 text-left transition-all hover:border-primary/50 hover:bg-primary/5"
              >
                <span className="text-sm font-medium leading-relaxed text-foreground">
                  {opt.label}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => setStep(Math.max(step - 1, 0))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary disabled:pointer-events-none disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <span className="text-xs text-muted-foreground">
            Free · no email needed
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
          <Stethoscope className="mr-2 h-3.5 w-3.5" /> Free self-audit
        </span>
        <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
          Find the one thing{" "}
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            holding your growth back
          </span>
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          First we find where you are on the ladder and what it's costing you.
          Then we check last month's numbers against our targets, from enquiry
          to customer. You'll see the one thing to fix first and the step that
          actually fits your stage — not the biggest one we could sell you.
        </p>
      </div>

      <GrowthBottleneckAudit />
    </div>
  </section>
);
