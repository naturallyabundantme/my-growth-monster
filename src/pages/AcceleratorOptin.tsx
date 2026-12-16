import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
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
const PAYMENT_LINK =
  "https://link.growthmonster.app/payment-link/6ae25be15b49394de8f57a5b";

const MAGNET = LEAD_MAGNETS.accelerator;

const AcceleratorOptin = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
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
    if (!isValidOptinSubmission(name, email, phone)) {
      setError("Please add your name, a valid email and a phone number.");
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
      formId: "accelerator-optin",
      formData: {
        first_name: firstName,
        last_name: lastName,
        email: email.trim(),
        phone: phone.trim(),
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email Address",
        phone: "Phone / Mobile Number",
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
        formName: "My Growth Monster Opt-In",
      },
    };

    postTrackingEvent(trackingPayload, {
      customFields: buildAnswerCustomFields(MAGNET.questions, answers),
    });

    setSubmitted(true);
    sessionStorage.setItem("accelerator_access", "granted");
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-primary/20">
      <SEOHead
        title="Get the My Growth Monster One-Pager | Growth Monster"
        description="Your self-improving in-house growth machine, built for you in 6 months. Enter your info and we'll send you the one-pager on how it works."
        canonical="/accelerator-optin"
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

      {/* Main Content Hero Section */}
      <main className="flex-1 flex items-center justify-center py-16 md:py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_20%,hsl(var(--primary)/0.12),transparent)] pointer-events-none"></div>

        <div className="container max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <div className="inline-block px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-display font-bold text-sm md:text-base uppercase tracking-wider">
            FOR SERVICE-BASED BUSINESSES
          </div>

          {/* Core Guarantee Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight leading-tight max-w-3xl mx-auto">
            I'll Guarantee{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              To Help You Get a Steady Flow of Qualified, Ready-to-Invest
              Clients
            </span>{" "}
            Every Week
          </h1>

          {/* Sub-headline */}
          <p className="text-xl md:text-2xl font-bold text-muted-foreground max-w-2xl mx-auto leading-snug">
            Without Relying on Erratic Referrals and Exhausting Content
            Creation...
          </p>

          {/* Instructions */}
          <p className="text-base md:text-lg text-muted-foreground/90 max-w-xl mx-auto pt-4">
            Click the button below, enter in your info and we'll text you a
            one-pager on how this works
          </p>

          {/* CTA Button */}
          <div className="pt-2">
            <Button
              size="lg"
              onClick={() => setIsOpen(true)}
              className="rounded-xl text-lg font-display font-extrabold px-10 py-7 shadow-[0_0_35px_-5px_hsl(var(--primary))] hover:shadow-[0_0_50px_-5px_hsl(var(--primary))] transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <span>Click Here For More Info</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-sm text-muted-foreground font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Instant
              One-Pager
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-primary" /> 100% Free & No
              Spam
            </span>
          </div>
        </div>
      </main>

      {/* Opt-In Modal Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md bg-card border-border shadow-2xl p-6 sm:p-8 rounded-2xl">
          <DialogHeader className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-2">
              <ArrowRight className="w-6 h-6" />
            </div>
            <DialogTitle className="text-2xl font-bold font-display text-foreground">
              Get the My Growth Monster One-Pager
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Enter your contact info below and we'll instantly send you the
              breakdown on how we build your self-improving in-house growth
              machine.
            </DialogDescription>
          </DialogHeader>

          {submitted ? (
            <AnswersSuccess
              magnet={MAGNET}
              name={name}
              email={email.trim()}
              answers={answers}
              continueHref="/my-growth-monster"
              continueLabel="Continue to My Growth Monster"
              dense
            />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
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
                <Label htmlFor="name" className="text-sm font-semibold">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="e.g. Alex Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="rounded-lg bg-background border-border focus:border-primary"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm font-semibold">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="alex@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="rounded-lg bg-background border-border focus:border-primary"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone" className="text-sm font-semibold">
                  Phone / Mobile Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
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
                className="w-full rounded-xl py-6 font-display font-bold text-base mt-2 shadow-lg shadow-primary/20"
              >
                Send Me The One-Pager
              </Button>

              <p className="text-xs text-center text-muted-foreground pt-1">
                🔒 We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Simple Footer */}
      <footer className="py-8 border-t border-border/40 bg-secondary/5 text-center text-xs text-muted-foreground space-y-3 px-4">
        <p className="max-w-2xl mx-auto leading-relaxed">
          Copyright © {new Date().getFullYear()}, Growth Monster. All rights
          reserved. This site is not a part of the Facebook™ website or
          Facebook™ Inc. Additionally, this site is NOT endorsed by Facebook™ in
          any way.
        </p>
        <div className="flex justify-center items-center gap-4 text-xs font-medium">
          <a href="/terms" className="hover:text-primary transition-colors">
            Terms
          </a>
          <span>|</span>
          <a href="#" className="hover:text-primary transition-colors">
            Disclaimer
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

export default AcceleratorOptin;
