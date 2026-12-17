import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  isValidOptinSubmission,
  HONEYPOT_FIELD,
  isHoneypotFilled,
  SUBMIT_FAILED_MESSAGE,
} from "@/lib/tracking";
import {
  auditFocusLine,
  auditFocusShort,
  useAuditResult,
} from "@/lib/growthAudit";
import {
  buildInterestOptions,
  buildPainLabel,
  buildOpportunityPoints,
} from "@/lib/closerFramework";
import { submitCloserSurvey } from "@/lib/closerPayload";
import { SubmitFallback } from "@/components/leadmagnet/SubmitFallback";
import { DetailsStep } from "@/components/mgm/closer/DetailsStep";
import { ClarifyStep } from "@/components/mgm/closer/ClarifyStep";
import { LabelStep } from "@/components/mgm/closer/LabelStep";
import { OverviewStep } from "@/components/mgm/closer/OverviewStep";
import { OpportunityStep } from "@/components/mgm/closer/OpportunityStep";
import { ConcernStep } from "@/components/mgm/closer/ConcernStep";
import { ReinforceStep } from "@/components/mgm/closer/ReinforceStep";

// Contact details are asked LAST. The visitor gets value from the questions
// first, so the form never opens by demanding name, email and phone.
const STEPS = [
  {
    letter: "01",
    short: "Focus",
    title: "What number isn't moving?",
    subtitle: "The one metric you'd fix first if you could.",
  },
  {
    letter: "02",
    short: "Reality",
    title: "Here's what we think is really happening",
    subtitle: "Name it precisely — then it can be fixed.",
  },
  {
    letter: "03",
    short: "History",
    title: "Where you are — and how you got here",
    subtitle: "The context behind the numbers today.",
  },
  {
    letter: "04",
    short: "Upside",
    title: "What changes once it's built",
    subtitle: "Three things that move when the machine is running.",
  },
  {
    letter: "05",
    short: "Concerns",
    title: "What you're weighing up",
    subtitle: "The honest answers before you decide anything.",
  },
  {
    letter: "06",
    short: "Confirm",
    title: "Confirm and send",
    subtitle: "Here's what you've told us — and what happens next.",
  },
  {
    letter: "07",
    short: "Details",
    title: "Where do we send the plan?",
    subtitle: "Last step — your details, then the plan goes out.",
  },
];

const DETAILS_ERROR =
  "Please add your name, a valid email and a phone number so we can send the plan.";

export const CloserSurvey = () => {
  const audit = useAuditResult();
  const interestOptions = useMemo(() => buildInterestOptions(audit), [audit]);
  const opportunities = useMemo(() => buildOpportunityPoints(audit), [audit]);

  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [interest, setInterest] = useState(interestOptions[0].value);
  const [painTarget, setPainTarget] = useState("");
  const [painDuration, setPainDuration] = useState("");
  const [tried, setTried] = useState<string[]>([]);
  const [labelReaction, setLabelReaction] = useState("");
  const [labelNote, setLabelNote] = useState("");
  const [situationNow, setSituationNow] = useState("");
  const [historyContext, setHistoryContext] = useState("");
  const [rootCause, setRootCause] = useState("");
  const [priority, setPriority] = useState("");
  const [concern, setConcern] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Interest options are built from the audit, so keep the selection in sync
  // when the visitor (re)takes it.
  useEffect(() => {
    setInterest(interestOptions[0].value);
  }, [interestOptions]);

  const painLabel = useMemo(
    () => buildPainLabel(audit, painTarget),
    [audit, painTarget],
  );

  const activeInterest =
    interestOptions.find((o) => o.value === interest) ?? interestOptions[0];

  const progress = Math.round((step / (STEPS.length - 1)) * 100);

  const toggleTried = (value: string) =>
    setTried((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );

  const next = () => {
    setError("");
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  };

  const send = async () => {
    if (!isValidOptinSubmission(name, email, phone)) {
      setError(DETAILS_ERROR);
      setStep(0);
      return;
    }

    setError("");
    setSubmitting(true);

    const sent = await submitCloserSurvey({
      name,
      email,
      phone,
      company,
      website,
      audit,
      answers: {
        interest,
        painTarget,
        painDuration,
        tried,
        painLabel: painLabel.label,
        painLabelReaction: [labelReaction, labelNote.trim()]
          .filter(Boolean)
          .join(" — "),
        situationNow,
        historyContext,
        rootCause,
        priority,
        concern,
      },
    });

    setSubmitting(false);

    if (!sent) {
      setError(SUBMIT_FAILED_MESSAGE);
      return;
    }

    setSubmitted(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (isHoneypotFilled(honeypot)) {
      setSubmitted(true);
      return;
    }

    void send();
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-primary/30 bg-card p-8 text-center shadow-2xl md:p-10">
        <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-primary" />
        <h3 className="mb-2 text-2xl font-bold text-foreground">
          Request received
        </h3>
        <p className="leading-relaxed text-muted-foreground">
          Thanks {name.trim().split(" ")[0] || "there"} — your brief is queued.
          The agents are researching{" "}
          {audit ? auditFocusShort(audit) : "your bottleneck"} first, a
          strategist QC/QA's the findings, then we'll be in touch to walk it
          through with you.
        </p>
        {audit && (
          <p className="mt-3 text-xs text-muted-foreground">
            Attached to your request: audit score {audit.overall}/100 ·{" "}
            {auditFocusLine(audit)} · {audit.bottleneckPhase} · your CLOSER
            answers · research brief + QC checklist.
          </p>
        )}
      </div>
    );
  }

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <ClarifyStep
            painTarget={painTarget}
            onPainTarget={setPainTarget}
            painDuration={painDuration}
            onPainDuration={setPainDuration}
            tried={tried}
            onToggleTried={toggleTried}
          />
        );
      case 1:
        return (
          <LabelStep
            painLabel={painLabel}
            audit={audit}
            labelReaction={labelReaction}
            onLabelReaction={setLabelReaction}
            labelNote={labelNote}
            onLabelNote={setLabelNote}
          />
        );
      case 2:
        return (
          <OverviewStep
            situationNow={situationNow}
            onSituationNow={setSituationNow}
            historyContext={historyContext}
            onHistoryContext={setHistoryContext}
            rootCause={rootCause}
            onRootCause={setRootCause}
          />
        );
      case 3:
        return (
          <OpportunityStep
            opportunities={opportunities}
            priority={priority}
            onPriority={setPriority}
          />
        );
      case 4:
        return <ConcernStep concern={concern} onConcern={setConcern} />;
      case 5:
        return (
          <ReinforceStep
            painLabel={painLabel}
            audit={audit}
            painDuration={painDuration}
            tried={tried}
            priority={priority}
            concern={concern}
            interest={activeInterest.value}
          />
        );
      default:
        return (
          <DetailsStep
            name={name}
            onName={setName}
            email={email}
            onEmail={setEmail}
            phone={phone}
            onPhone={setPhone}
            company={company}
            onCompany={setCompany}
            website={website}
            onWebsite={setWebsite}
            interest={interest}
            onInterest={setInterest}
            interestOptions={interestOptions}
            activeInterest={activeInterest}
            audit={audit}
          />
        );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl rounded-3xl border border-border/60 bg-card p-7 text-left shadow-2xl md:p-9"
    >
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          <span>
            Step {step + 1} of {STEPS.length}
          </span>
          <span className="text-primary">
            {STEPS[step].letter} · {STEPS[step].short}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-primary/15">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${Math.max(progress, 4)}%` }}
          />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-foreground font-display">
          {STEPS[step].title}
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {STEPS[step].subtitle}
        </p>
      </div>

      {/* Honeypot — hidden from humans, bots fill it */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <input
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {renderStep()}

      {error === SUBMIT_FAILED_MESSAGE ? (
        <SubmitFallback onRetry={() => void send()} />
      ) : (
        error && (
          <p className="mt-4 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-2.5 text-xs font-medium text-destructive">
            {error}
          </p>
        )
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border/50 pt-5">
        <button
          type="button"
          onClick={back}
          disabled={step === 0}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary disabled:pointer-events-none disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <span className="hidden text-[11px] text-muted-foreground sm:block">
          {step === STEPS.length - 1
            ? "No spam — details are only used for this request."
            : "Skip anything you'd rather cover live."}
        </span>

        {step < STEPS.length - 1 ? (
          <Button
            key="next"
            type="button"
            onClick={next}
            className="rounded-full px-6 font-semibold"
          >
            Next
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button
            key="submit"
            type="submit"
            size="lg"
            disabled={submitting}
            className="rounded-full px-6 py-5 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))] transition-all hover:shadow-[0_0_40px_-5px_hsl(var(--primary))]"
          >
            {submitting ? "Sending…" : "Send my growth plan"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </form>
  );
};
