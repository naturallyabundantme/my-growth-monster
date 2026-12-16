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
  Code2,
  Network,
  TrendingDown,
  Clock,
  Lock,
  Bolt,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Check,
  Compass,
  Magnet,
  Handshake,
  Cpu,
  Users,
  UserCheck,
  Gem,
  Tag,
  Headset,
  Rocket,
  Sparkles,
  CalendarClock,
} from "lucide-react";
import { AcceleratorTestimonials } from "@/components/AcceleratorTestimonials";
import { SEOHead } from "@/components/SEOHead";
import { ACCELERATOR_FAQS, buildFaqSchema } from "@/lib/faqSchema";

const BOOKING_LINK =
  "https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu";
const WAVING_MONSTER =
  "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png";

const AccLanding = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20">
      <SEOHead
        title="The Accelerator — We Build Your Client Growth Machine In-House | Growth Monster"
        description="A 6-month done-with-you coaching engagement for service-based businesses. We engineer, install and hand over a complete client acquisition system — your team runs it, you own it. No agency retainers, no renting your growth."
        canonical="/accelerator"
        ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
        schemaJson={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "The Accelerator — 6-Month In-House Client Growth Machine Build",
            serviceType:
              "Done-with-you client acquisition system build for service-based businesses",
            provider: {
              "@type": "Organization",
              name: "Growth Monster",
              url: "https://growthmonster.org",
            },
            areaServed: "Worldwide",
            description:
              "Over 6 months we work side-by-side with you to engineer, install, and hand over a complete client acquisition system — strategy, marketing, sales, technology, and culture — built in your account and owned by you.",
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: "197",
              description:
                "Ongoing software & support from $197/mo after the 6-month build.",
            },
          },
          buildFaqSchema(ACCELERATOR_FAQS),
        ]}
      />
      {/* Simple Header */}
      <header className="w-full py-6 border-b border-border/40 bg-background/80 backdrop-blur-sm">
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
              Invitation Only
            </span>
            A 6-month, done-with-you coaching engagement for qualified partners.
          </span>
        </div>

        {/* Hero */}
        <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]"></div>
          <div className="container relative mx-auto px-4 text-center z-10 max-w-4xl">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
              <Code2 className="w-4 h-4 mr-2" />
              Build Your Client Growth Machine In-House
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold max-w-4xl mx-auto leading-tight mb-8 tracking-tight text-foreground">
              We Build Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Client Growth Machine
              </span>{" "}
              In-House
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
              Over 6 months we work side-by-side with you to engineer, install,
              and hand over a complete client acquisition system — your team
              runs it, you own it. No agency retainers, no renting your growth.
              Just a machine built to last.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="rounded-full text-base px-8 py-6 w-full sm:w-auto shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
              >
                <a href={BOOKING_LINK}>
                  Book Your Strategy Session
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground font-medium">
              <span className="flex items-center gap-1.5">
                <CalendarClock className="h-4 w-4 text-primary" /> 6-Month
                Done-With-You Build
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" /> Built & Owned
                In-House
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
              <span className="flex items-center gap-1.5">
                <Bolt className="h-4 w-4 text-primary" /> Ongoing Support After
              </span>
            </div>
          </div>
        </section>

        {/* Problem / Agitation */}
        <section className="py-16 md:py-24 bg-secondary/5 border-b border-border/40">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
                Stop Renting Your Growth
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Most service businesses stay trapped because their growth lives
                inside an agency — not inside their own business.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Network,
                  title: "You Don't Own The System",
                  copy: "Your leads, automations, and follow-ups live in someone else's account. The moment you leave, the machine walks out the door with them.",
                },
                {
                  icon: TrendingDown,
                  title: "Agency Retainers Forever",
                  copy: "Paying month after month for execution you never learn. The work gets done, but your team never builds the capability to run it themselves.",
                },
                {
                  icon: Clock,
                  title: "No In-House Capability",
                  copy: "Every new campaign, automation, or funnel requires a ticket, a wait, and another invoice. You stay dependent instead of self-sufficient.",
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

        <AcceleratorTestimonials />

        {/* Core 5 Growth Protocol */}
        <section className="py-16 md:py-24 bg-secondary/5 border-b border-border/40">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
                The Core 5 Growth Protocol
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Over 6 months we install each pillar into your business — and
                train your team to run it.
              </p>
            </div>
            <div className="space-y-5">
              {[
                {
                  num: "01",
                  title: "Strategy",
                  tag: "The Compass",
                  desc: "Custom growth roadmap, diagnostic positioning, and KPI reality mapping to kill guesswork and vanity metrics.",
                  icon: Compass,
                },
                {
                  num: "02",
                  title: "Marketing",
                  tag: "The Magnet",
                  desc: "High-converting inbound funnels and value-first nurture assets that attract ready-to-invest prospects automatically.",
                  icon: Magnet,
                },
                {
                  num: "03",
                  title: "Sales",
                  tag: "The Connection",
                  desc: "Diagnostic clarity scripts, the CLOSER conversion framework, and risk-reversal structures that enrol clients without pressure.",
                  icon: Handshake,
                },
                {
                  num: "04",
                  title: "Technology",
                  tag: "The Multiplier",
                  desc: "Turnkey all-in-one CRM deployment: calendar booking, unified CRM, and automated SMS/Email workflows — installed in your account.",
                  icon: Cpu,
                },
                {
                  num: "05",
                  title: "Culture",
                  tag: "The Engine",
                  desc: "Complete SOP and training library so any assistant or team member operates your client pipelines hands-free.",
                  icon: Users,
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

        {/* Deliverables */}
        <section className="py-16 md:py-24 border-b border-border/40">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
                What We Build Together Over 6 Months
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Every deliverable installed in your business — and handed over
                for your team to run.
              </p>
            </div>

            <Card className="bg-card border-border/50 shadow-lg mb-12">
              <CardContent className="p-2 md:p-4">
                {[
                  {
                    title: "Custom Acquisition Architecture & Growth Roadmap",
                    desc: "Done-with-you positioning and acquisition mapping to engineer steady, qualified discovery calls.",
                  },
                  {
                    title: "All-In-One CRM Engine (Installed In Your Account)",
                    desc: "Complete deployment of lead pipelines, calendar flows, automated follow-up, and diagnostic forms — in your account, owned by you.",
                  },
                  {
                    title:
                      "Complete Training & Standard Operating Procedure Library",
                    desc: "Step-by-step masterclasses and plug-and-play SOPs so your team or VA runs client acquisition on autopilot.",
                  },
                  {
                    title:
                      "Dedicated Support Portal & On-Demand Success Sessions",
                    desc: "Continuous troubleshooting support, community access, and strategic review sessions when you need them throughout the build.",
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

            {/* Application / Booking CTA — no price shown */}
            <div
              id="claim"
              className="relative text-center rounded-3xl border-2 border-primary bg-card p-10 md:p-14 shadow-2xl"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,hsl(var(--primary)/0.1),transparent)] rounded-3xl pointer-events-none"></div>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-5 py-1 rounded-full whitespace-nowrap z-20">
                Apply To Work With Us
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-foreground">
                  The Accelerator — 6-Month Build
                </h3>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                  We work with a limited number of partners each intake. Book a
                  strategy session to see if your business is a fit, walk
                  through the build plan, and get started.
                </p>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-2 mb-8 text-sm text-foreground">
                  <CalendarClock className="h-4 w-4 text-primary" />
                  Done-with-you build ·{" "}
                  <strong className="text-foreground font-semibold">
                    Ongoing software & support from just $197/mo after
                  </strong>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button
                    size="lg"
                    asChild
                    className="w-full md:w-auto rounded-full text-base px-10 py-6 font-bold shadow-lg shadow-primary/20"
                  >
                    <a href={BOOKING_LINK}>
                      Book Your Strategy Session
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
                <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground text-center max-w-md mx-auto">
                  <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                  <span>
                    <strong className="text-foreground font-semibold">
                      No lock-in:
                    </strong>{" "}
                    If we're not the right fit, we'll tell you straight.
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
                Clear, direct answers about the Accelerator, the 6-month build,
                and what happens after.
              </p>
            </div>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {ACCELERATOR_FAQS.map((f, i) => (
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
              Build It In-House
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-foreground">
              Stop Renting Your Growth.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Own The Machine.
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
              Book a strategy session and let's map out your 6-month in-house
              build together.
            </p>
            <Button
              size="lg"
              asChild
              className="rounded-full text-base px-8 py-6 shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
            >
              <a href={BOOKING_LINK}>
                Book Your Strategy Session
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AccLanding;
