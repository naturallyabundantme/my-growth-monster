import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_IDS,
  isValidOptinSubmission,
  HONEYPOT_FIELD,
  isHoneypotFilled,
} from "@/lib/tracking";
import { SEOHead } from "@/components/SEOHead";
import { QuestionFields } from "@/components/leadmagnet/QuestionFields";
import { AnswersSuccess } from "@/components/leadmagnet/AnswersSuccess";
import {
  LEAD_MAGNETS,
  isAnswersComplete,
  buildAnswerCustomFields,
} from "@/lib/leadMagnet";

const WAVING_MONSTER =
  "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png";
const SAAS_URL = "/saas";

const MAGNET = LEAD_MAGNETS["intro-pricing"];

const IntroPricingOptin = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot: a bot filled the hidden field — silently pretend success but
    // never send to the CRM, so blank/spam submissions never reach analytics.
    if (isHoneypotFilled(honeypot)) {
      setSubmitted(true);
      return;
    }

    // Block empty / invalid submissions from ever hitting the CRM.
    if (!isValidOptinSubmission(name, email, "")) {
      setError("Please add your name and a valid email address.");
      return;
    }

    // Every question must be answered so the PDF is actually useful.
    if (!isAnswersComplete(MAGNET.questions, answers)) {
      setError(
        "Answer the three questions above so we can personalise your PDF.",
      );
      return;
    }

    setError("");

    const trimmedName = name.trim();
    const firstSpace = trimmedName.indexOf(" ");
    const firstName =
      firstSpace === -1 ? trimmedName : trimmedName.slice(0, firstSpace);
    const lastName = firstSpace === -1 ? "" : trimmedName.slice(firstSpace + 1);

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "intro-pricing-optin",
      formData: {
        first_name: firstName,
        last_name: lastName,
        email: email.trim(),
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email Address",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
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
        formName: "Intro Pricing Opt In",
      },
    };

    postTrackingEvent(trackingPayload, {
      customFields: buildAnswerCustomFields(MAGNET.questions, answers),
    });

    setSubmitted(true);
    sessionStorage.setItem("intro_pricing_access", "granted");
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-primary/20">
      <SEOHead
        title="Unlock Intro Pricing | Growth Monster"
        description="Enter your details to reveal our crazy low monthly rates for beginners and testers on the Growth Monster App."
        canonical="/intro-pricing-optin"
        noIndex
        ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
      />
      {/* Top Bar / Logo */}
      <header className="w-full py-6 border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Button
            variant="ghost"
            asChild
            className="text-muted-foreground hover:text-foreground gap-1.5 -ml-2"
          >
            <Link to="/">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
          <a
            href="/"
            className="flex items-center gap-3 hover:opacity-90 transition-opacity"
          >
            <img
              src={WAVING_MONSTER}
              alt="Growth Monster"
              className="h-12 w-12 object-contain drop-shadow-[0_0_12px_rgba(6,226,122,0.35)]"
            />
            <span className="font-display font-extrabold text-xl tracking-tight uppercase text-foreground">
              GROWTH <span className="text-primary">MONSTER</span>
            </span>
          </a>
          <div className="w-[72px]" aria-hidden="true" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-16 md:py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_20%,hsl(var(--primary)/0.12),transparent)] pointer-events-none"></div>

        <div className="container max-w-lg mx-auto relative z-10">
          <div className="text-center mb-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-display font-bold text-sm uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Intro Plans
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Unlock{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Intro Pricing
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Enter your details below to reveal our crazy low monthly rates for
              beginners and testers.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-border/50 bg-card shadow-xl p-6 sm:p-8">
            {submitted ? (
              <AnswersSuccess
                magnet={MAGNET}
                name={name}
                email={email.trim()}
                answers={answers}
                continueHref={SAAS_URL}
                continueLabel="Continue to Intro Pricing"
                dense
              />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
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
                <div className="space-y-1.5">
                  <Label htmlFor="intro-name" className="text-sm font-semibold">
                    Full Name
                  </Label>
                  <Input
                    id="intro-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="rounded-lg bg-background border-border focus:border-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="intro-email"
                    className="text-sm font-semibold"
                  >
                    Email
                  </Label>
                  <Input
                    id="intro-email"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="rounded-lg bg-background border-border focus:border-primary"
                  />
                </div>

                <QuestionFields
                  questions={MAGNET.questions}
                  answers={answers}
                  onChange={(id, value) =>
                    setAnswers((prev) => ({ ...prev, [id]: value }))
                  }
                  className="pt-1"
                />

                {error && (
                  <p className="text-xs font-semibold text-destructive">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  className="w-full rounded-lg py-6 font-display font-bold text-base shadow-lg shadow-primary/20"
                >
                  Reveal Pricing
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            )}
          </div>

          <div className="mt-6 flex items-center justify-center text-sm text-muted-foreground gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>Your information is secure. We hate spam too.</span>
          </div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="py-8 border-t border-border/40 bg-secondary/5 text-center text-xs text-muted-foreground space-y-3 px-4">
        <p className="max-w-2xl mx-auto leading-relaxed">
          Copyright © {new Date().getFullYear()}, Growth Monster. All rights
          reserved.
        </p>
        <div className="flex justify-center items-center gap-4 text-xs font-medium">
          <a href="/terms" className="hover:text-primary transition-colors">
            Terms
          </a>
          <span>|</span>
          <a href="/privacy" className="hover:text-primary transition-colors">
            Privacy
          </a>
        </div>
      </footer>
    </div>
  );
};

export default IntroPricingOptin;
