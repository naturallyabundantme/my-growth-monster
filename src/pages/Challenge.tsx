import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Star,
  Target,
  Calendar,
  TrendingUp,
  Award,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_IDS,
  SUBMIT_FAILED_MESSAGE,
} from "@/lib/tracking";
import { SEOHead } from "@/components/SEOHead";
import { SubmitFallback } from "@/components/leadmagnet/SubmitFallback";

const WAVING_MONSTER =
  "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png";
const HERO_IMAGE =
  "https://vibe.filesafe.space/1778671645845328984/assets/04b8ed85-31d4-4e15-b1d5-914d20e2edfa.png";

const Challenge = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "5-day-client-growth-challenge",
      formData: {
        first_name: firstName,
        last_name: lastName,
        email,
        phone,
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email Address",
        phone: "Phone Number",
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
        formName: "5-Day Client Growth Challenge Signup",
      },
    };

    const sent = await postTrackingEvent(trackingPayload);

    if (!sent) {
      setError(SUBMIT_FAILED_MESSAGE);
      return;
    }

    setError("");
    setSubmitted(true);
  };

  const scrollToEnroll = () => {
    document.getElementById("enroll")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20">
      <SEOHead
        title="5-Day Client Growth Challenge — Build a Machine That Fills Your Calendar | Growth Monster"
        description="Join our FREE 5-day challenge to build a data-driven lead generation machine. Stop guessing and start growing your service-based business with predictable, high-quality leads and automated booking."
        canonical="/challenge"
        ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
        schemaJson={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: "5-Day Client Growth Challenge",
          description:
            "A free 5-day challenge that builds the core of a data-driven client acquisition machine for service-based businesses.",
          provider: {
            "@type": "Organization",
            name: "Growth Monster",
            url: "https://growthmonster.org",
          },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            description: "100% free, normally $497.",
          },
        }}
      />
      {/* Header */}
      <header className="sticky top-0 z-50 w-full py-4 border-b border-border/40 bg-background/90 backdrop-blur-md">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="text-muted-foreground hover:text-foreground gap-1.5 -ml-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>

          <a
            href="/"
            className="flex items-center gap-3 hover:opacity-90 transition-opacity"
          >
            <img
              src={WAVING_MONSTER}
              alt="Growth Monster"
              className="h-10 w-10 object-contain drop-shadow-[0_0_12px_rgba(6,226,122,0.35)]"
            />
            <span className="font-display font-extrabold text-lg tracking-tight uppercase text-foreground">
              GROWTH <span className="text-primary">MONSTER</span>
            </span>
          </a>

          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
              <a href="#about" className="hover:text-primary transition-colors">
                About
              </a>
              <a
                href="#challenge"
                className="hover:text-primary transition-colors"
              >
                The Challenge
              </a>
              <a href="#bonus" className="hover:text-primary transition-colors">
                Bonuses
              </a>
            </nav>
            <Button
              onClick={scrollToEnroll}
              size="sm"
              className="rounded-full font-bold px-5"
            >
              Enroll Free
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 border-b border-border/40 overflow-hidden">
        <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-10%,hsl(var(--primary)/0.15),transparent)] pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold">
                <Star className="w-3.5 h-3.5 fill-primary" />
                Limited Time: FREE 5-Day Challenge
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-foreground">
                Build a Machine That Fills Your Calendar with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60 italic">
                  High-Quality Leads
                </span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
                Escape the marketing guesswork. Implement our data-driven system
                and achieve predictable, scalable growth for your service-based
                business.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
                <Button
                  size="lg"
                  onClick={scrollToEnroll}
                  className="rounded-full text-base font-bold px-8 py-6 shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all"
                >
                  Get for free what others pay $5k+ for!
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground pt-2">
                <div className="flex -space-x-2">
                  <img
                    src="https://i.pravatar.cc/100?img=11"
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-background object-cover"
                  />
                  <img
                    src="https://i.pravatar.cc/100?img=12"
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-background object-cover"
                  />
                  <img
                    src="https://i.pravatar.cc/100?img=13"
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-background object-cover"
                  />
                  <img
                    src="https://i.pravatar.cc/100?img=14"
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-background object-cover"
                  />
                </div>
                <span className="font-medium">
                  Built for growth-minded founders
                </span>
              </div>
            </div>

            {/* Hero Image + Stat Card */}
            <div className="relative mx-auto w-full max-w-[540px] lg:mx-0">
              <div className="aspect-video overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl relative">
                <img
                  src={HERO_IMAGE}
                  alt="Entrepreneur analyzing growth"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-background/30 to-transparent"></div>
              </div>

              {/* Floating Stat Card */}
              <div className="absolute -bottom-6 -left-6 hidden md:block rounded-xl bg-card p-4 shadow-xl border border-border/80 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-primary/10 p-2 text-primary">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      +127% ROI
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Avg. Participant Growth
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-16 md:py-24 bg-secondary/5 border-b border-border/40"
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              Stop Gambling on Growth. Start Building.
            </h2>
            <p className="text-lg text-muted-foreground">
              Most service businesses rely on referrals and "hope" marketing. We
              help you build a predictable client acquisition machine that works
              while you sleep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Data-Driven Strategy",
                desc: "Stop guessing what works. Use hard data to find your most profitable clients.",
              },
              {
                icon: Calendar,
                title: "Automated Booking",
                desc: "A system that qualifies leads and books them directly onto your calendar.",
              },
              {
                icon: TrendingUp,
                title: "Scalable Systems",
                desc: "Build a foundation that allows you to grow without burning out.",
              },
            ].map((card) => (
              <Card
                key={card.title}
                className="bg-card border-border/50 hover:border-primary/40 hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="p-8">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-foreground">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {card.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge Curriculum & Bonus Section */}
      <section
        id="challenge"
        className="py-16 md:py-24 border-b border-border/40"
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Days 1-5 */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                5-Day Roadmap
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                The 5-Day Client Growth Challenge
              </h2>
              <p className="text-lg text-muted-foreground">
                Normally $497, this action-packed challenge is your roadmap to
                freedom. In just 5 days, we'll build the core of your growth
                machine.
              </p>

              <ul className="space-y-4 pt-2">
                {[
                  "Day 1: The High-Ticket Offer Architecture",
                  "Day 2: Identifying Your Dream Client Avatar",
                  "Day 3: The Lead Magnet & Qualification Funnel",
                  "Day 4: Automated Appointment Booking Systems",
                  "Day 5: The Growth Monster Scaling Blueprint",
                ].map((day) => (
                  <li key={day} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 text-primary shrink-0" />
                    <span className="font-semibold text-foreground text-base">
                      {day}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bonus Box */}
            <div
              id="bonus"
              className="rounded-3xl bg-secondary p-8 md:p-10 text-secondary-foreground shadow-2xl relative overflow-hidden border border-border/50"
            >
              <div className="absolute top-0 right-0 -z-0 h-40 w-40 bg-primary/20 blur-3xl rounded-full"></div>

              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary p-3 text-primary-foreground">
                    <Award className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Exclusive Bonus</h3>
                    <p className="text-primary text-sm font-semibold">
                      Value: $1,200+
                    </p>
                  </div>
                </div>

                <h4 className="text-2xl font-bold leading-snug text-secondary-foreground">
                  30 Days of Support &amp; Implementation
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Don't just learn—implement. Join now and get access to our
                  support community for a full 30 days. We'll help you
                  troubleshoot, optimize, and launch your machine.
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    "24/7 Resource Library",
                    "Support Portal For Any Questions",
                    "Learning Hub On Demand Training",
                  ].map((bonusItem) => (
                    <div
                      key={bonusItem}
                      className="flex items-center gap-3 rounded-xl bg-background/50 border border-border/40 p-3.5 text-sm font-medium"
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      <span>{bonusItem}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enrollment Section */}
      <section
        id="enroll"
        className="py-20 md:py-28 bg-primary text-primary-foreground relative overflow-hidden"
      >
        <div className="container mx-auto px-4 relative z-10 max-w-2xl text-center space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
              Ready to Become a Growth Monster?
            </h2>
            <p className="text-lg text-primary-foreground/90 max-w-lg mx-auto">
              Enter your details below to see if this challenge is right for you
              and claim your free spot.
            </p>
          </div>

          <Card className="bg-card text-foreground shadow-2xl border-none rounded-2xl overflow-hidden">
            <CardContent className="p-8 md:p-10">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-primary mx-auto animate-bounce" />
                  <h3 className="text-2xl font-bold text-foreground">
                    Congratulations! Your Spot is Reserved!
                  </h3>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    We've sent your challenge access details to your email.
                    Check your inbox now to get started!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="firstName"
                        className="text-sm font-semibold"
                      >
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        className="h-12 bg-background border-border focus:border-primary"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="lastName"
                        className="text-sm font-semibold"
                      >
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                        className="h-12 bg-background border-border focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-sm font-semibold">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-12 bg-background border-border focus:border-primary"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-sm font-semibold">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+61 400 000 000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="h-12 bg-background border-border focus:border-primary"
                    />
                  </div>

                  {error === SUBMIT_FAILED_MESSAGE ? (
                    <SubmitFallback />
                  ) : (
                    error && (
                      <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs font-semibold text-destructive">
                        {error}
                      </p>
                    )
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-14 rounded-xl text-lg font-bold shadow-lg shadow-primary/30 mt-2"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Claim My Free Spot Now!
                  </Button>

                  <p className="text-center text-xs text-muted-foreground pt-1 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                    By signing up, you agree to our Terms and Privacy Policy.
                    Your data is 100% secure.
                  </p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/40 bg-secondary/5 text-xs text-muted-foreground">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src={WAVING_MONSTER}
              alt="Growth Monster"
              className="h-8 w-8 object-contain grayscale opacity-70"
            />
            <span className="font-display font-bold text-sm text-foreground">
              GROWTH MONSTER
            </span>
          </div>
          <p>
            © {new Date().getFullYear()} Growth Monster. All Rights Reserved.
          </p>
          <div className="flex gap-6 font-medium">
            <a href="/privacy" className="hover:text-primary transition-colors">
              Privacy
            </a>
            <a href="/terms" className="hover:text-primary transition-colors">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Challenge;
