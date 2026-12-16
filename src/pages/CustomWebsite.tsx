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
  Globe,
  Smartphone,
  Paintbrush,
  Zap,
  CalendarClock,
  Sparkles,
  ClipboardList,
  Rocket,
  MousePointerClick,
  CreditCard,
  Search,
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";

const BOOKING_LINK =
  "https://link.growthmonster.app/widget/booking/RC895gZEvEqViIvKTGHj";
const SIGNUP_LINK = "https://growthmonster.app";
const WAVING_MONSTER =
  "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png";

const CustomWebsite = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20">
      <SEOHead
        title="Free Custom Website With Any Subscription — From $7/m | Growth Monster"
        description="Get a free custom website when you start any Growth Monster subscription. Fully built, mobile-friendly and conversion-ready — starting at only $7/m."
        canonical="/custom-website"
        ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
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
              Limited Offer
            </span>
            A free custom website with any subscription — starting at only $7/m.
          </span>
        </div>

        {/* Hero */}
        <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]"></div>
          <div className="container relative mx-auto px-4 text-center z-10 max-w-4xl">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
              <Globe className="w-4 h-4 mr-2" />
              Free Custom Website With Any Subscription
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold max-w-4xl mx-auto leading-tight mb-8 tracking-tight text-foreground">
              Get A{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Free Custom Website
              </span>{" "}
              With Any Subscription
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
              Stop settling for a template that looks like everyone else's.
              Start any Growth Monster subscription and we'll design, build and
              launch a custom website for your business — fully branded,
              mobile-friendly and built to convert. Plans start at only $7/m.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="rounded-full text-base px-8 py-6 w-full sm:w-auto shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
              >
                <a href={SIGNUP_LINK}>
                  Sign Up At growthmonster.app
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full text-base px-8 py-6 w-full sm:w-auto transition-all font-semibold bg-background/50 backdrop-blur-sm border-primary/20 hover:bg-primary/10 hover:text-primary cursor-pointer"
              >
                <a href={BOOKING_LINK}>Book Your Growth Audit</a>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground font-medium">
              <span className="flex items-center gap-1.5">
                <CreditCard className="h-4 w-4 text-primary" /> From Only $7/m
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
              <span className="flex items-center gap-1.5">
                <Paintbrush className="h-4 w-4 text-primary" /> 100% Custom
                Design
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
              <span className="flex items-center gap-1.5">
                <Rocket className="h-4 w-4 text-primary" /> Built & Launched For
                You
              </span>
            </div>
          </div>
        </section>

        {/* The Problem */}
        <section className="py-16 md:py-24 bg-secondary/5 border-b border-border/40">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
                Your Website Is Costing You Clients
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Most small business websites are either expensive one-off builds
                that go stale, or cheap templates that scream DIY. Both quietly
                bleed leads every day.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Search,
                  title: "Old & Outdated",
                  copy: "A site built years ago that doesn't reflect your business, doesn't rank, and doesn't build trust with today's buyers.",
                },
                {
                  icon: Smartphone,
                  title: "Broken On Mobile",
                  copy: "Most of your visitors are on a phone. If your site isn't fast and flawless on mobile, they bounce before they ever read a word.",
                },
                {
                  icon: CreditCard,
                  title: "Big Upfront Costs",
                  copy: "Agencies charge thousands for a build, then hundreds more for every small change. That's before the hosting and maintenance fees.",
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

        {/* What's Included */}
        <section className="py-16 md:py-24 border-b border-border/40">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
                What Your Free Website Includes
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Not a stripped-down landing page — a real, fully custom website
                designed and built by our team around your brand and your offer.
              </p>
            </div>
            <div className="space-y-5">
              {[
                {
                  num: "01",
                  title: "100% Custom Design",
                  tag: "Your Brand",
                  desc: "No cookie-cutter templates. We design your site around your brand colours, voice and positioning so it looks like a market leader, not a clone.",
                  icon: Paintbrush,
                },
                {
                  num: "02",
                  title: "Mobile-First & Lightning Fast",
                  tag: "Every Device",
                  desc: "Built to load fast and look flawless on phones, tablets and desktops — because that's where your customers actually browse.",
                  icon: Smartphone,
                },
                {
                  num: "03",
                  title: "Conversion-Ready Pages",
                  tag: "Built To Sell",
                  desc: "Strategic layouts, clear calls to action and lead capture forms wired straight into your CRM — every visit has somewhere to go.",
                  icon: MousePointerClick,
                },
                {
                  num: "04",
                  title: "Fully Managed & Hosted",
                  tag: "Zero Hassle",
                  desc: "Hosting, SSL security and ongoing updates are all handled for you. Need a change? Just ask — no developer bills, no downtime.",
                  icon: Zap,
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

        {/* How It Works */}
        <section className="py-16 md:py-24 bg-secondary/5 border-b border-border/40">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
                How To Claim Your Free Website
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Three simple steps between you and a website that finally works
                as hard as you do.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: ClipboardList,
                  step: "Step 1",
                  title: "Pick Your Subscription",
                  desc: "Choose any Growth Monster subscription — plans start at only $7/m. Every tier includes your free custom website build.",
                },
                {
                  icon: Sparkles,
                  step: "Step 2",
                  title: "We Design & Build",
                  desc: "Our team designs your custom site around your brand and offer, then builds it and wires it into your CRM and booking flow.",
                },
                {
                  icon: Rocket,
                  step: "Step 3",
                  title: "You Launch & Grow",
                  desc: "We launch your site, connected to your funnels and automations — so every click, call and booking lands exactly where it should.",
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

        {/* CTA Block */}
        <section
          id="claim"
          className="py-16 md:py-24 border-b border-border/40"
        >
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="relative text-center rounded-3xl border-2 border-primary bg-card p-10 md:p-14 shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,hsl(var(--primary)/0.1),transparent)] rounded-3xl pointer-events-none"></div>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-5 py-1 rounded-full whitespace-nowrap z-20">
                Free Custom Website
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-foreground">
                  Free Custom Website — With Any Subscription
                </h3>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                  A fully custom, conversion-ready website designed and built by
                  our team — yours free when you start any subscription. Plans
                  start at only $7/m.
                </p>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-2 mb-8 text-sm text-foreground">
                  <CreditCard className="h-4 w-4 text-primary" />
                  From only{" "}
                  <strong className="text-foreground font-semibold">
                    $7/m
                  </strong>{" "}
                  · Website build included
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button
                    size="lg"
                    asChild
                    className="w-full md:w-auto rounded-full text-base px-10 py-6 font-bold shadow-lg shadow-primary/20"
                  >
                    <a href={SIGNUP_LINK}>
                      Sign Up At growthmonster.app
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="w-full md:w-auto rounded-full text-base px-10 py-6 font-bold border-primary/20 hover:bg-primary/10 hover:text-primary"
                  >
                    <a href={BOOKING_LINK}>Book Your Growth Audit</a>
                  </Button>
                </div>
                <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground text-center max-w-md mx-auto">
                  <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                  <span>
                    <strong className="text-foreground font-semibold">
                      No lock-in tricks:
                    </strong>{" "}
                    if we're not the right fit, we'll tell you straight.
                  </span>
                </p>
              </div>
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
                Clear, direct answers about the free custom website offer.
              </p>
            </div>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                {
                  icon: CreditCard,
                  q: "Is the website really free?",
                  a: "Yes — the design and build of your custom website is included at no extra cost with any Growth Monster subscription. Subscriptions start at only $7/m, and your website build is part of the package.",
                },
                {
                  icon: Globe,
                  q: "What do I need to qualify?",
                  a: "Just an active Growth Monster subscription at any tier. Whether you're on the entry plan or a full growth package, your free custom website build is included.",
                },
                {
                  icon: CalendarClock,
                  q: "How long does the build take?",
                  a: "Most custom websites are designed, built and launched within a few weeks. We'll walk through your brand, goals and content in a short kickoff call, then handle the rest.",
                },
                {
                  icon: Paintbrush,
                  q: "Can I give input on the design?",
                  a: "Absolutely. We start from your brand — colours, logo, voice and the offer you want to lead with — and iterate with you until the site feels exactly right.",
                },
                {
                  icon: Zap,
                  q: "What about hosting and updates?",
                  a: "Hosting, SSL security and ongoing updates are all managed for you as part of your subscription. Need content changes? Just ask — no developer bills.",
                },
              ].map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="bg-card border border-border/50 rounded-2xl px-2 overflow-hidden"
                >
                  <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary px-4 py-5">
                    <span className="flex items-center gap-3">
                      <f.icon className="h-5 w-5 text-primary shrink-0" />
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
              Free Custom Website · From Only $7/m
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-foreground">
              A Website That Works As Hard As{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                You Do.
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
              Sign up at growthmonster.app or book your free Growth Audit to see
              exactly how your new website fits into your growth plan.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="rounded-full text-base px-8 py-6 shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
              >
                <a href={SIGNUP_LINK}>
                  Sign Up At growthmonster.app
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full text-base px-8 py-6 font-semibold border-primary/20 hover:bg-primary/10 hover:text-primary"
              >
                <a href={BOOKING_LINK}>Book Your Growth Audit</a>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CustomWebsite;
