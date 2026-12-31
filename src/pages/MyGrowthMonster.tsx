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
import { TeamBuild } from "@/components/mgm/TeamBuild";
import { OfferBreakdown } from "@/components/mgm/OfferBreakdown";
import { InHouseCost } from "@/components/mgm/InHouseCost";
import { CloserSurvey } from "@/components/mgm/CloserSurvey";
import { ProcessInfographsSection } from "@/components/mgm/ProcessInfographs";
import { GrowthBottleneckAuditSection } from "@/components/mgm/GrowthBottleneckAudit";
import { AgentHandoffSection } from "@/components/mgm/AgentHandoff";
import { BookingSectionWrapper } from "@/components/mgm/BookingSection";
import { ClientProof } from "@/components/mgm/ClientProof";
import { MY_GROWTH_MONSTER_FAQS } from "@/lib/faqSchema";
import { TwoPathways } from "@/components/mgm/TwoPathways";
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
      "Strategy, system build & team training in months 1–3",
      "Automation managed for you from month 4",
      "Monthly system performance audit + accountability",
      "No lock-in for the first 3 months",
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
        title="My Growth Monster — Strategy & Automation That Sets Founders Free"
        description="Strategy, system build and team training in months 1–3, then managed automation, performance audits and ongoing training support. From A$1,997/mo."
        canonical="/"
        schemaJson={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "My Growth Monster — Strategy & Automation That Sets Founders Free",
            serviceType:
              "Growth strategy, system build, automation management, performance auditing, team training and accountability",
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
              name: "Service-based business owners",
            },
            description:
              "A self-improving growth system with team training and accountability. Months 1–3: team training, strategy and system build. From month 4: automation management, system performance auditing and ongoing training support and guidance. No lock-in for the first three months — you own the system.",
            offers: [
              {
                "@type": "Offer",
                name: "Core — strategy, system build & team training (months 1–3)",
                description:
                  "Months 1–3: growth strategy and architecture, system build (CRM, follow-up, nurture and booking pipeline), team training, standard reporting and the Growth Monster App. No lock-in — change your mind anytime.",
                price: "2997",
                priceCurrency: "AUD",
              },
              {
                "@type": "Offer",
                name: "Core — automation management & performance auditing (months 4–15)",
                description:
                  "Months 4–15: 12-month commitment at A$1,997/mo. Automation management, system performance auditing, monthly team check-in and accountability, and ongoing training support and guidance.",
                price: "1997",
                priceCurrency: "AUD",
              },
              {
                "@type": "Offer",
                name: "Core — Click-to-Close Managed System (month to month)",
                description:
                  "From month 16: stays at A$1,997/mo on a month-to-month basis. Cancel anytime with 30 days' notice.",
                price: "1997",
                priceCurrency: "AUD",
              },
              {
                "@type": "Offer",
                name: "Advanced Strategy add-on",
                description:
                  "Core clients only, from A$1,000/mo: a 1-1 growth session with your operations manager, helping them with strategy, implementation performance and leadership skills, plus custom dashboards and a monthly pipeline conversion audit.",
                price: "1000",
                priceCurrency: "AUD",
              },
              {
                "@type": "Offer",
                name: "Lead-Flow add-on",
                description:
                  "Once follow-up is fixed: ads inside the system, creative and retargeting. Ad spend billed separately.",
                price: "2000",
                priceCurrency: "AUD",
              },
            ],
          },
          // The FAQPage schema is rendered statically in index.html so crawlers
          // that don't execute JavaScript can still read it. Adding it here too
          // would duplicate the FAQPage block.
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
                Growth Monster is the strategy and automation that sets founders
                free — a self-improving growth system with team training and
                accountability built in. Months 1–3 we train your team, set the
                strategy and build the system. From month 4 we manage the
                automation, audit system performance and train your team to work
                with our systems. You own your system.
              </p>

              {/* What you buy, how long it takes, what you end up with. */}
              <ol className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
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
              <p className="mb-8 text-sm text-muted-foreground">
                Two pathways:{" "}
                <a
                  href="#pathways"
                  className="font-semibold text-primary hover:underline"
                >
                  we manage it with your team, or you run everything in-house
                  (Enterprise)
                </a>
                .
              </p>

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

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground font-medium">
                <span className="flex items-center gap-1.5">
                  <CalendarClock className="h-4 w-4 text-primary" /> Strategy,
                  build &amp; training in months 1–3
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-primary" /> Team trained &amp;
                  accountable
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-primary" /> You own
                  everything
                </span>
              </div>
            </div>

            <ArchitectureStack />
          </div>

          {/* Commitment + investment — full width, single column */}
          <div className="mt-12 w-full rounded-2xl border border-primary/25 bg-primary/5 p-6 md:p-8">
            <p className="flex items-start gap-3 text-base leading-relaxed text-foreground md:text-lg">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <span>
                <strong className="font-semibold">
                  No lock-in for the first 3 months.
                </strong>{" "}
                Change your mind anytime. After that it's a 12-month growth
                management commitment at A$1,997/mo, then month to month —
                cancel anytime with 30 days' notice. You own your system either
                way.
              </span>
            </p>
            <p className="mt-4 border-t border-primary/15 pt-4 pl-8 text-base leading-relaxed text-muted-foreground">
              <strong className="font-semibold text-foreground">
                Investment:
              </strong>{" "}
              A$2,997/mo for months 1–3 (team training, strategy and system
              build), then A$1,997/mo for automation management and performance
              auditing on a 12-month commitment, then month to month. Add-ons
              optional. Ad spend and usage billed separately.
            </p>
          </div>
        </div>
      </section>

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
              the system and the team that runs it — inside your business.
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
      <AgentHandoffSection />
      <BookingSectionWrapper />

      <TwoPathways />
      <BuildTimeline />
      <TeamBuild />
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
              Straight answers about the install, the team and what happens
              after month three.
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
            plan, mapped to the bottleneck the audit found, with the install
            sequence and the team we'd teach to run it. No obligation.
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
