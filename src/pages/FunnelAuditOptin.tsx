import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Sparkles,
  Filter,
  AlertTriangle,
  AlertOctagon,
  TrendingUp,
  FileSpreadsheet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  postTrackingEvent,
  isValidOptinSubmission,
  getTrackingSessionId,
  TRACKING_IDS,
  SUBMIT_FAILED_MESSAGE,
} from "@/lib/tracking";
import { SEOHead } from "@/components/SEOHead";
import { SubmitFallback } from "@/components/leadmagnet/SubmitFallback";
import { QuestionFields } from "@/components/leadmagnet/QuestionFields";
import { AnswersSuccess } from "@/components/leadmagnet/AnswersSuccess";
import {
  LEAD_MAGNETS,
  CUSTOM_FIELD_IDS,
  isAnswersComplete,
  buildAnswerCustomFields,
} from "@/lib/leadMagnet";

const MAGNET = LEAD_MAGNETS["funnel-audit"];

export const FunnelAuditOptin: React.FC = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [monthlyRevenue, setMonthlyRevenue] = useState("$10k - $50k / mo");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [botTrap, setBotTrap] = useState("");

  const handleBack = () => {
    navigate("/");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botTrap) return;

    if (!isValidOptinSubmission(firstName, email, phone)) {
      toast.error(
        "Please provide your name, a valid email address, and a contact phone number.",
      );
      return;
    }

    if (!isAnswersComplete(MAGNET.questions, answers)) {
      setError("Answer the three questions so we can personalise your PDF.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    const sent = await postTrackingEvent(
      {
        type: "external_form_submission",
        timestamp: Date.now(),
        formId: "funnel-performance-audit-optin",
        formData: {
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          email: email.trim(),
          phone: phone.trim(),
        },
        formLabels: {
          first_name: "First Name",
          last_name: "Last Name",
          email: "Email",
          phone: "Phone",
        },
        url: window.location.href,
        title: document.title,
        path: window.location.pathname,
        userAgent: navigator.userAgent,
        trackingId: TRACKING_IDS.trackingId,
        locationId: TRACKING_IDS.locationId,
        projectId: TRACKING_IDS.projectId,
        sessionId: getTrackingSessionId(),
        properties: {
          deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
            ? "mobile"
            : "desktop",
          source: "ai_studio",
          projectId: TRACKING_IDS.projectId,
          formName: "Funnel Performance Audit Optin",
        },
      },
      {
        customFields: {
          ...buildAnswerCustomFields(MAGNET.questions, answers),
          [CUSTOM_FIELD_IDS.revenue]: {
            value: monthlyRevenue,
            label: "Monthly Revenue",
          },
        },
      },
    );

    if (!sent) {
      setIsSubmitting(false);
      setError(SUBMIT_FAILED_MESSAGE);
      return;
    }

    try {
      sessionStorage.setItem("funnel_audit_unlocked", "true");
      sessionStorage.setItem("funnel_audit_name", firstName.trim());
      sessionStorage.setItem("funnel_audit_email", email.trim());
    } catch {}

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SEOHead
        title="Free Funnel Performance Audit | Growth Monster"
        description="Find the exact bottleneck killing your sales. Plug in your funnel numbers and get a prioritised action plan ranked by revenue impact. Get instant free access."
        canonical="/funnel-audit-optin"
        noIndex
        ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
      />
      {/* Top Simple Header */}
      <header className="border-b border-border/40 bg-card/60 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <Link to="/" className="flex items-center gap-2">
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png"
              alt="Growth Monster Logo"
              className="w-8 h-8 rounded-full border border-primary/40 shadow-sm"
            />
            <span className="font-extrabold text-lg tracking-tight font-display">
              Growth<span className="text-primary">Monster</span>
            </span>
          </Link>

          <div className="w-16" />
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Context & Proof */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary tracking-wide uppercase">
              <Filter className="w-3.5 h-3.5" />
              Free Funnel Audit Web App + Prioritised Action Plan
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight leading-tight">
              Find The Exact{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">
                Bottleneck
              </span>{" "}
              Killing Your Sales.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Plug in your funnel numbers — ad clicks, landing page views,
              leads, booked calls, showed calls, closed deals. Our Funnel
              Tracking Performance system instantly flags which stage is
              healthy, which to watch, which is a bottleneck, and which is
              critical — even clicks going nowhere — then ranks your next steps
              by revenue impact.
            </p>

            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl border border-border bg-card/60 flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] mt-1.5 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-foreground">
                    HEALTHY — Keep Doing It
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Stage hits or beats target. Maintain and optimise.
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl border border-border bg-card/60 flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)] mt-1.5 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-foreground">
                    WATCH — Slightly Below
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Small gap from target. Test a quick fix.
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl border border-border bg-card/60 flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)] mt-1.5 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-foreground">
                    BOTTLENECK — Major Leak
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Big gap. This stage is costing you the most revenue.
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl border border-border bg-card/60 flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.8)] mt-1.5 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-foreground">
                    CRITICAL — Rebuild Now
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Stage is broken. Stop and rebuild this step.
                  </div>
                </div>
              </div>
            </div>

            {/* Document Preview Snippet */}
            <div className="p-4 rounded-2xl border border-border bg-secondary/30 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold font-mono uppercase text-primary">
                  Included Free Inside
                </div>
                <div className="text-sm font-bold text-foreground truncate">
                  Funnel Performance Tracker + Prioritised Next-Step Plan
                </div>
                <div className="text-xs text-muted-foreground">
                  Interactive stage tracker, CSV import/export, bottleneck
                  detection & ranked action plan.
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Opt-in Form Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center mx-auto mb-3">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight text-foreground">
                  Get Instant Free Access
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Answer three quick questions and we'll build your personalised
                  audit PDF.
                </p>
              </div>

              {submitted ? (
                <AnswersSuccess
                  magnet={MAGNET}
                  name={`${firstName} ${lastName}`.trim()}
                  email={email.trim()}
                  answers={answers}
                  continueHref="/funnel-audit"
                  continueLabel="Continue to the Funnel Audit App"
                  dense
                />
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="company_url"
                    value={botTrap}
                    onChange={(e) => setBotTrap(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-foreground/80 mb-1">
                        First Name *
                      </label>
                      <Input
                        type="text"
                        required
                        placeholder="Jane"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="bg-background/80"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-foreground/80 mb-1">
                        Last Name
                      </label>
                      <Input
                        type="text"
                        placeholder="Doe"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="bg-background/80"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-1">
                      Work Email *
                    </label>
                    <Input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-background/80"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-1">
                      Phone Number *
                    </label>
                    <Input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-background/80"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-1">
                      Monthly Revenue
                    </label>
                    <select
                      value={monthlyRevenue}
                      onChange={(e) => setMonthlyRevenue(e.target.value)}
                      className="w-full h-10 px-3 rounded-md border border-input bg-background/80 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="Under $10k / mo">Under $10k / mo</option>
                      <option value="$10k - $50k / mo">$10k - $50k / mo</option>
                      <option value="$50k - $100k / mo">
                        $50k - $100k / mo
                      </option>
                      <option value="$100k+ / mo">$100k+ / mo</option>
                    </select>
                  </div>

                  <QuestionFields
                    questions={MAGNET.questions}
                    answers={answers}
                    onChange={(id, value) =>
                      setAnswers((prev) => ({ ...prev, [id]: value }))
                    }
                    dense
                    className="pt-1"
                  />

                  {error === SUBMIT_FAILED_MESSAGE ? (
                    <SubmitFallback />
                  ) : (
                    error && (
                      <p className="text-[11px] font-semibold text-destructive">
                        {error}
                      </p>
                    )
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full text-base font-bold shadow-lg shadow-primary/25 cursor-pointer mt-2"
                  >
                    {isSubmitting
                      ? "Unlocking..."
                      : "Launch Funnel Audit Web App"}
                  </Button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-muted-foreground pt-1">
                    <Lock className="w-3.5 h-3.5 text-primary" />
                    <span>Instant Access · No Credit Card · 100% Free</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FunnelAuditOptin;
