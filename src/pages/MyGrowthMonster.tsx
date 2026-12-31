import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SEOHead } from "@/components/SEOHead";
import { ArchitectureStack } from "@/components/mgm/ArchitectureStack";
import { BuildTimeline } from "@/components/mgm/BuildTimeline";
import { OfferBreakdown } from "@/components/mgm/OfferBreakdown";
import { InHouseCost } from "@/components/mgm/InHouseCost";
import { CloserSurvey } from "@/components/mgm/CloserSurvey";
import { ProcessInfographsSection } from "@/components/mgm/ProcessInfographs";
import { GrowthBottleneckAuditSection } from "@/components/mgm/GrowthBottleneckAudit";
import { PaidAuditSection } from "@/components/mgm/PaidAuditSection";
import { AgentHandoffSection } from "@/components/mgm/AgentHandoff";
import { BookingSectionWrapper } from "@/components/mgm/BookingSection";
import { ClientProof } from "@/components/mgm/ClientProof";
import { EmotionalClarity } from "@/components/mgm/EmotionalClarity";
import { EnquiryLeakDiagram } from "@/components/mgm/EnquiryLeakDiagram";
import { MY_GROWTH_MONSTER_FAQS, buildFaqSchema } from "@/lib/faqSchema";
import { ORGANIZATION_SCHEMA, WEBSITE_SCHEMA } from "@/lib/siteSchema";
import { OFFER } from "@/lib/offer";
import {
  ArrowRight,
  Check,
  Database,
  Magnet,
  MousePointerClick,
  Workflow,
  Bot,
  BookOpenCheck,
  CalendarClock,
  Users,
  ShieldCheck,
  Sparkles,
  Minus,
} from "lucide-react";

const BOOKING_LINK = "#book-session";

const MODULES = [
  {
    icon: Database,
    title: "Data & attribution",
    copy: "One source of truth. Tracking, UTMs, call and lead attribution wired so you know what every dollar returns.",
  },
  {
    icon: Magnet,
    title: "Acquisition engine",
    copy: "The system that fills your diary: offers, creative, landing pages and campaigns built to produce qualified conversations predictably.",
  },
  {
    icon: MousePointerClick,
    title: "Conversion & follow-up",
    copy: "Speed-to-lead, nurture sequences and booking flows that stop good leads from going cold.",
  },
  {
    icon: Workflow,
    title: "CRM & pipeline ops",
    copy: "Pipelines, stages, tasks and handoffs designed so nothing depends on someone remembering.",
  },
  {
    icon: Bot,
    title: "AI agents & reporting",
    copy: "Agents that qualify, follow up and surface the numbers that matter — decisions, not dashboards.",
  },
  {
    icon: BookOpenCheck,
    title: "SOPs & training library",
    copy: "Every process documented and recorded, so your team can run the machine without us.",
  },
];

const COMPARE = [
  {
    label: "Rent an agency",
    tone: "muted" as const,
    points: [
      "Growth lives in their accounts",
      "You pay forever for execution",
      "Your team never learns the system",
      "Leaving means starting over",
    ],
  },
  {
    label: "Hire in-house",
    tone: "muted" as const,
    points: [
      "A$325k–A$440k a year in salaries alone",
      "Months of trial and error",
      "No blueprint to build from",
      "Hard to know who to hire first",
    ],
  },
  {
    label: "My Growth Monster",
    tone: "primary" as const,
    points: [
      "Follow-up system built in your accounts in months 1–3",
      "Managed and reported for you from month 4",
      "Strategy included, no extra staff needed",
      "You approve every word before it goes out",
    ],
  },
];

const MyGrowthMonster = () => {
  // Deep links like /#growth-audit land here — scroll once the sections mount.
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (!hash || hash.length < 2) return;
      const el = document.getElementById(hash.slice(1));
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    };
    const timer = window.setTimeout(scrollToHash, 120);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  return (
    <div className="w-full bg-background selection:bg-primary/20">
      <SEOHead
        title="Business Automation & Follow-Up Systems | My Growth Monster"
        description="Business automation and CRM follow-up for fully booked Australian service businesses. We audit, build and manage it so growth stops running through you."
        canonical="/"
        schemaJson={[
          ORGANIZATION_SCHEMA,
          WEBSITE_SCHEMA,
          buildFaqSchema(MY_GROWTH_MONSTER_FAQS),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "My Growth Monster — Managed Growth Systems",
            serviceType:
              "Managed growth systems: strategy, build, management and reporting",
            provider: {
              "@type": "Organization",
              name: "Growth Monster",
              url: "https://growthmonster.org",
            },
            areaServed: {
              "@type": "Country",
              name: "Australia",
            },
            audience: {
              "@type": "BusinessAudience",
              name: "Established service businesses",
            },
            description:
              "We audit, design, build and manage your follow-up system end to end — pipeline, automations, follow-up, nurture and reporting. Strategy and initial PAYG credit included. All prices AUD, no GST added. Ad spend separate.",
            offers: [
              {
                "@type": "Offer",
                name: "Managed Growth Systems — months 1–3",
                description:
                  "Audit, design and build of your follow-up system, with strategy included.",
                price: "2997",
                priceCurrency: "AUD",
              },
              {
                "@type": "Offer",
                name: "Managed Growth Systems — month 4 onwards",
                description:
                  "Management and reporting of your follow-up system. Term confirmed in writing before you start.",
                price: "1997",
                priceCurrency: "AUD",
              },
              {
                "@type": "Offer",
                name: "Growth Monster App",
                description:
                  "App, support portal, custom onboarding and website. 30-day trial.",
                price: "167",
                priceCurrency: "AUD",
              },
              {
                "@type": "Offer",
                name: "Growth Monster App + weekly group coaching",
                description:
                  "Everything in the App plus a weekly manager-led group coaching call and a monthly performance audit. 30-day trial.",
                price: "197",
                priceCurrency: "AUD",
              },
              {
                "@type": "Offer",
                name: "Paid audit",
                description:
                  "Full diagnosis, written priority plan and findings session. Credited to Managed month 1 if you start within 30 days of the report.",
                price: "997",
                priceCurrency: "AUD",
              },
            ],
          },
          // index.html renders the same Organization, WebSite and FAQPage
          // blocks statically (data-rh) for crawlers that skip JavaScript;
          // Helmet replaces them with these once the app runs.
        ]}
      />

      {/* Hero */}
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.5)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.5)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_60%,transparent_100%)]" />

        <div className="container relative z-10 mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 mr-2" />
                For service-based business owners
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] mb-6 tracking-tight text-foreground font-display">
                Your growth depends on you.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                  We install the systems that set you free.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                Enquiries slip through, quotes go quiet and everything runs
                through you. We audit, design and build your follow-up system,
                then manage it for you and report back in plain numbers.
                Strategy included. No extra staff needed.
              </p>

              {/* What we do, in order. */}
              <ol className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {OFFER.stages.map((s) => (
                  <li
                    key={s.step}
                    className="rounded-xl border border-border/60 bg-card px-4 py-3"
                  >
                    <p className="font-mono text-[0.6rem] uppercase tracking-wider text-primary">
                      Step {s.step}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {s.title}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mb-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <Button
                  size="lg"
                  asChild
                  className="rounded-full text-base px-8 py-6 shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
                >
                  <a href="#growth-audit">
                    Run the free growth audit
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
              <p className="mb-8 text-sm text-muted-foreground">
                Six questions, two minutes, no email. Or{" "}
                <a
                  href={BOOKING_LINK}
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  book a Growth Audit session
                </a>{" "}
                and we'll walk your bottleneck through with you.
              </p>
            </div>

            <ArchitectureStack />
          </div>

          {/* Key points — one line across the full page width */}
          <ul className="mt-12 flex w-full flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-2xl border border-border/60 bg-card px-6 py-4 md:flex-nowrap md:px-10">
            {[
              { icon: CalendarClock, label: "Built in months 1–3" },
              { icon: Users, label: "No extra staff needed" },
              { icon: ShieldCheck, label: "You approve every word" },
            ].map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 whitespace-nowrap text-base font-medium text-foreground"
              >
                <Icon className="h-5 w-5 shrink-0 text-primary" />
                {label}
              </li>
            ))}
          </ul>

          {/* Investment + terms — full width, single column */}
          <div className="mt-12 w-full rounded-2xl border border-primary/25 bg-primary/5 p-6 md:p-8">
            <p className="flex items-start gap-3 text-base leading-relaxed text-foreground md:text-lg">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <span>
                <strong className="font-semibold">Investment:</strong> Managed
                Growth Systems is A$2,997/mo for months 1–3 (audit, design and
                build), then A$1,997/mo (manage and improve). Strategy and
                initial PAYG credit included. Term and cancellation details are
                confirmed in writing before you start.
              </span>
            </p>
            <p className="mt-4 border-t border-primary/15 pt-4 pl-8 text-base leading-relaxed text-muted-foreground">
              Not ready for done-for-you? Start with the free self-audit, the
              app from A$167/mo, or a{" "}
              <a
                href="#offer"
                className="font-semibold text-primary hover:underline"
              >
                smaller rung
              </a>
              . All prices AUD, no GST added. Ad spend is separate and paid by
              you directly to Meta or Google. No results guarantee.
            </p>
          </div>
        </div>
      </section>

      <EmotionalClarity />
      <EnquiryLeakDiagram />

      {/* The shift */}
      <section className="py-16 md:py-24 border-b border-border/40">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground font-display">
              Stop renting growth.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Own the machine.
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Agencies rent you results. Hiring in-house is a gamble. We build
              your follow-up system inside your accounts and run it for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPARE.map((col) => (
              <div
                key={col.label}
                className={
                  col.tone === "primary"
                    ? "relative rounded-3xl border-2 border-primary bg-card p-8 shadow-xl"
                    : "rounded-3xl border border-border/50 bg-secondary/5 p-8"
                }
              >
                {col.tone === "primary" && (
                  <div className="absolute -top-3 left-8 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                    The difference
                  </div>
                )}
                <h3 className="text-xl font-bold text-foreground mb-5">
                  {col.label}
                </h3>
                <ul className="space-y-3">
                  {col.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm">
                      {col.tone === "primary" ? (
                        <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      ) : (
                        <Minus className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                      )}
                      <span
                        className={
                          col.tone === "primary"
                            ? "text-foreground leading-relaxed"
                            : "text-muted-foreground leading-relaxed"
                        }
                      >
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we engineer */}
      <section className="py-16 md:py-24 bg-secondary/5 border-b border-border/40">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary mb-5">
              What we build
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground font-display">
              Six layers of your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                growth machine
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We engineer the whole stack — not one campaign or one funnel. Each
              layer is built in your accounts, documented, and handed to your
              team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((m) => (
              <div
                key={m.title}
                className="group rounded-2xl border border-border/50 bg-card p-7 transition-all hover:border-primary/40 hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 transition-transform group-hover:scale-110">
                  <m.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {m.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {m.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessInfographsSection />
      <GrowthBottleneckAuditSection />

      <PaidAuditSection />
      <AgentHandoffSection />
      <BookingSectionWrapper />

      <BuildTimeline />
      <OfferBreakdown />
      <InHouseCost />
      <ClientProof />

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 py-16 md:py-24 border-b border-border/40"
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-foreground font-display">
              Frequently asked questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Straight answers about what's included, what it costs and how the
              terms work.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {MY_GROWTH_MONSTER_FAQS.map((f, i) => (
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
      <section
        id="build-plan"
        className="scroll-mt-24 py-20 md:py-28 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]" />
        <div className="container relative z-10 mx-auto px-4 text-center max-w-3xl">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 mr-2" />
            Request your growth plan
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-foreground font-display">
            Your click-to-close system.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              Built inside your business.
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-6">
            A few quick questions — details last — and we'll send your growth
            plan, mapped to what the audit found, with the order we'd fix things
            in and the rung that fits. No obligation.
          </p>
          <div className="mb-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-primary" /> Plan built on your
              bottleneck
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bot className="h-4 w-4 text-primary" /> Agents research it first
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" /> QC/QA'd before
              your session
            </span>
          </div>
          <CloserSurvey />
          <p className="mt-8 text-sm text-muted-foreground">
            Prefer to talk it through?{" "}
            <a
              href={BOOKING_LINK}
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Book a Growth Audit
            </a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default MyGrowthMonster;
