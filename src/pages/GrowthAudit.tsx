import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  ShieldCheck,
  Search,
  MousePointerClick,
  Phone,
  Target,
  TrendingUp,
  Zap,
  Stethoscope,
  ClipboardList,
  Lightbulb,
  CalendarClock,
  Sparkles,
  Activity,
  Filter,
  Gauge,
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { GROWTH_AUDIT_FAQS, buildFaqSchema } from "@/lib/faqSchema";

const BOOKING_LINK =
  "https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu";
const WAVING_MONSTER =
  "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png";

const GrowthAudit = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20">
      <SEOHead
        title="Free Growth Audit — Find Out What's Stopping Your Growth | Growth Monster"
        description="A free 1-hour diagnostic session that traces your customer journey from click to close. Pin down exactly where leads are leaking and the fastest path to profitable growth."
        canonical="/growth-audit"
        ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
        schemaJson={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Free Growth Audit — Click-to-Close Diagnostic Session",
            serviceType:
              "Free 1-hour growth diagnostic reviewing traffic, landing page, lead capture, sales calls and profitability",
            provider: {
              "@type": "Organization",
              name: "Growth Monster",
              url: "https://growthmonster.org",
            },
            areaServed: "Worldwide",
            description:
              "A free 1-hour diagnostic session that traces your customer journey from first ad click to closed deal, identifies where leads are leaking, and gives you a prioritised, ROI-ranked action plan.",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
              description: "100% free, no obligation.",
            },
          },
          buildFaqSchema(GROWTH_AUDIT_FAQS),
        ]}
      />
      {/* Simple Header */}
      <header className="w-full py-6 border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() =>
              window.history.length > 1 ? navigate(-1) : navigate("/")
            }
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
              className="h-12 w-12 object-contain drop-shadow-[0_0_12px_rgba(6,226,122,0.35)]"
            />
            <span className="font-display font-extrabold text-xl tracking-tight uppercase text-foreground">
              GROWTH <span className="text-primary">MONSTER</span>
            </span>
          </a>
          <div className="w-[72px]" aria-hidden="true" />
        </div>
      </header>

      <div className="w-full flex-1 bg-background selection:bg-primary/20">
        {/* Announcement Bar */}
        <div className="w-full border-b border-border/40 bg-secondary/5 text-center py-2.5 px-4">
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-primary px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-primary-foreground">
              Free Session
            </span>
            A no-fluff diagnostic of what is really stopping your growth.
          </span>
        </div>

        {/* Hero */}
        <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]"></div>
          <div className="container relative mx-auto px-4 text-center z-10 max-w-4xl">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
              <Stethoscope className="w-4 h-4 mr-2" />
              Diagnostic From Click To Close
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold max-w-4xl mx-auto leading-tight mb-8 tracking-tight text-foreground">
              Find Out What's{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Stopping Your Growth
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
              In a single focused session we trace every step of your customer
              journey — from the first ad click to the closed deal — and pin
              down exactly where leads are leaking, where money is being burned,
              and the fastest path to profitable growth.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="rounded-full text-base px-8 py-6 w-full sm:w-auto shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
              >
                <a href={BOOKING_LINK}>
                  Book Your Free Growth Audit
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground font-medium">
              <span className="flex items-center gap-1.5">
                <CalendarClock className="h-4 w-4 text-primary" /> 1-Hour
                Session
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" /> 100% Free, No
                Obligation
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
              <span className="flex items-center gap-1.5">
                <Activity className="h-4 w-4 text-primary" /> Walk Away With A
                Plan
              </span>
            </div>
          </div>
        </section>

        {/* Problem / Agitation */}
        <section className="py-16 md:py-24 bg-secondary/5 border-b border-border/40">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
                Growth Stalled? You're Not Alone.
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Most service businesses don't have a growth problem — they have
                a leak problem. Leads pour in at the top and quietly drain out
                somewhere between the click and the close.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Filter,
                  title: "You Can't See The Leak",
                  copy: "Spending on ads, content, and tools — but no single view of where prospects actually drop off. You're optimising blind.",
                },
                {
                  icon: TrendingUp,
                  title: "Vanity Metrics, Not Revenue",
                  copy: "Reports full of clicks, impressions, and likes that never translate into booked calls or paying clients.",
                },
                {
                  icon: Zap,
                  title: "Guessing What To Fix Next",
                  copy: "Every month a new tactic, a new tool, a new idea — with no clear priority and no way to know what actually moves the needle.",
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="p-8 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <c.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{c.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {c.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What The Audit Covers — Click To Close */}
        <section className="py-16 md:py-24 border-b border-border/40">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
                A Full Review, From Click To Close
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We walk through every stage of your customer journey together
                and diagnose what's working, what's broken, and what to fix
                first.
              </p>
            </div>
            <div className="space-y-5">
              {[
                {
                  num: "01",
                  title: "Traffic & Ads",
                  tag: "The Click",
                  desc: "Are your ads reaching the right people? We review targeting, creative, CTR, and cost efficiency to see if your top-of-funnel is actually filling the pipe.",
                  icon: MousePointerClick,
                },
                {
                  num: "02",
                  title: "Landing Page & Funnel",
                  tag: "The Visit",
                  desc: "Where do clicks go to die? We trace landing page views, bounce, and the drop-off between ad click and page load to find the silent leaks.",
                  icon: Search,
                },
                {
                  num: "03",
                  title: "Lead Capture & Nurture",
                  tag: "The Opt-In",
                  desc: "Is your offer converting visitors into leads? We check form friction, follow-up speed, and nurture sequences that turn interest into intent.",
                  icon: Target,
                },
                {
                  num: "04",
                  title: "Booking & Sales Call",
                  tag: "The Conversation",
                  desc: "Are leads actually showing up? We review booking rates, show rates, and your sales conversation to find where ready-to-buy prospects slip away.",
                  icon: Phone,
                },
                {
                  num: "05",
                  title: "Close & Profitability",
                  tag: "The Result",
                  desc: "Does the math work? We map your cost per lead, cost per acquisition, and lifetime value so you know exactly which lever drives the most profit.",
                  icon: Gauge,
                },
              ].map((p) => (
                <div
                  key={p.num}
                  className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 p-6 md:p-7 rounded-2xl bg-card border border-border/50 hover:border-primary/40 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4 md:gap-5 md:w-72 shrink-0">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                      <p.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-foreground">
                        {p.title}
                      </h4>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {p.tag}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 md:border-l md:border-border/40 md:pl-6">
                    <span className="font-display text-2xl font-extrabold text-primary/30 shrink-0">
                      {p.num}
                    </span>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What You Walk Away With */}
        <section className="py-16 md:py-24 bg-secondary/5 border-b border-border/40">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
                What You Walk Away With
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                This isn't a sales pitch in disguise. You leave the session with
                a clear, prioritised plan — whether or not we ever work
                together.
              </p>
            </div>

            <Card className="bg-card border-border/50 shadow-lg mb-12">
              <CardContent className="p-2 md:p-4">
                {[
                  {
                    title: "A Clear Diagnosis Of Your Biggest Leak",
                    desc: "The single stage of your funnel where the most revenue is slipping through — backed by your own numbers, not guesswork.",
                  },
                  {
                    title: "A Prioritised Fix-First List",
                    desc: "The exact levers to pull, ranked by ROI and profit impact, so you know what to change this week, this month, and next quarter.",
                  },
                  {
                    title: "Your Click-To-Close Funnel Map",
                    desc: "A visual map of every stage from first ad click to closed deal, with benchmarks so you can track improvement over time.",
                  },
                  {
                    title: "An Honest Recommendation",
                    desc: "Whether you should DIY it, use our free tools, or get hands-on help — we'll tell you straight, with no pressure to buy anything.",
                  },
                ].map((s, i, arr) => (
                  <div
                    key={s.title}
                    className={`flex flex-col md:flex-row md:items-center justify-between gap-3 p-6 ${
                      i !== arr.length - 1 ? "border-b border-border/40" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {s.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {s.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Booking CTA */}
            <div
              id="claim"
              className="relative text-center rounded-3xl border-2 border-primary bg-card p-10 md:p-14 shadow-2xl"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,hsl(var(--primary)/0.1),transparent)] rounded-3xl pointer-events-none"></div>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-5 py-1 rounded-full whitespace-nowrap z-20">
                Book Your Free Session
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-foreground">
                  The Growth Audit Session
                </h3>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                  1 hour, one conversation, a complete diagnosis of what's
                  stopping your growth — and a prioritised plan to fix it. Free,
                  with no obligation.
                </p>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-2 mb-8 text-sm text-foreground">
                  <CalendarClock className="h-4 w-4 text-primary" />
                  Free 1-hour session ·{" "}
                  <strong className="text-foreground font-semibold">
                    Walk away with a plan
                  </strong>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button
                    size="lg"
                    asChild
                    className="w-full md:w-auto rounded-full text-base px-10 py-6 font-bold shadow-lg shadow-primary/20"
                  >
                    <a href={BOOKING_LINK}>
                      Book Your Free Growth Audit
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
                <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground text-center max-w-md mx-auto">
                  <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                  <span>
                    <strong className="text-foreground font-semibold">
                      No pressure:
                    </strong>{" "}
                    If we're not the right fit, we'll tell you straight.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How The Session Works */}
        <section className="py-16 md:py-24 border-b border-border/40">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
                How The Session Works
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Three simple steps. No prep required — just bring your numbers
                and your questions.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: ClipboardList,
                  step: "Step 1",
                  title: "Book Your Slot",
                  desc: "Pick a time that works. You'll get a short intake form so we can review your business before we meet.",
                },
                {
                  icon: Lightbulb,
                  step: "Step 2",
                  title: "We Diagnose Together",
                  desc: "On the call we walk through your funnel from click to close, identify the leaks, and prioritise the fixes.",
                },
                {
                  icon: Sparkles,
                  step: "Step 3",
                  title: "Leave With A Plan",
                  desc: "You walk away with a clear, prioritised action plan — whether you implement it yourself or with our help.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="p-8 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all text-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 mx-auto">
                    <s.icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {s.step}
                  </span>
                  <h3 className="text-xl font-bold mb-3 mt-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 md:py-24 bg-secondary/5 border-b border-border/40">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
                Frequently Answered Questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Clear, direct answers about the Growth Audit session.
              </p>
            </div>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {GROWTH_AUDIT_FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="bg-card border border-border/50 rounded-2xl px-2 overflow-hidden"
                >
                  <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary px-4 py-5">
                    <span className="flex items-center gap-3">
                      <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-base px-4 pb-5">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 md:py-24 relative overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]"></div>
          <div className="container relative mx-auto px-4 text-center z-10 max-w-3xl">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              Stop Guessing. Start Growing.
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-foreground">
              Find The Leak.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Fix The Flow.
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
              Book your free Growth Audit and walk away with a clear,
              prioritised plan to get your growth moving again.
            </p>
            <Button
              size="lg"
              asChild
              className="rounded-full text-base px-8 py-6 shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
            >
              <a href={BOOKING_LINK}>
                Book Your Free Growth Audit
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default GrowthAudit;
