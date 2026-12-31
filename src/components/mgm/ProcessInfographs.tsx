import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowRight,
  ArrowLeft,
  Maximize2,
  CheckCircle2,
  Sparkles,
  Flame,
  Filter,
  TrendingUp,
  RefreshCw,
  Zap,
} from "lucide-react";

export interface InfographItem {
  id: string;
  step: string;
  badge: string;
  title: string;
  subhead: string;
  imageUrl: string;
  icon: typeof Flame;
  summary: string;
  breakdown: {
    label: string;
    points: string[];
  };
  takeaway: string;
  actionCta: string;
  actionHref: string;
}

export const INFOGRAPHS: InfographItem[] = [
  {
    id: "owner-bottleneck",
    step: "01",
    badge: "The Root Trap",
    title: "When everything runs through you",
    subhead: "The business can't grow past the owner's capacity.",
    imageUrl:
      "https://vibe.filesafe.space/1797406855886078559/attachments/d47419de-b072-48b0-8558-22cd1b5794e4.png",
    icon: Flame,
    summary:
      "When every decision, every client and every problem routes directly through you, you become the narrowest point in your entire company. The harder you push, the more exhausted you get.",
    breakdown: {
      label: "What this creates vs What we engineer",
      points: [
        "The Trap: Every decision, client issue, and operational fire lands on your desk.",
        "The Personal Cost: Constant stress, burnout, and zero time for the people you love.",
        "The Solution: We build and manage the follow-up system so enquiries and quotes stop depending on you.",
      ],
    },
    takeaway: "Empowerment through self-improving systems.",
    actionCta: "Audit your current bottleneck",
    actionHref: "/#growth-audit",
  },
  {
    id: "flow-narrowest-point",
    step: "02",
    badge: "The Law of Constraints",
    title: "Your flow is set by the narrowest point",
    subhead: "More leads won't fix a bottleneck downstream.",
    imageUrl:
      "https://vibe.filesafe.space/1797406855886078559/attachments/f1b112da-34a3-41f1-9d06-ecced9d2d1ef.png",
    icon: Filter,
    summary:
      "Flow equals the width of your bottleneck. If your speed-to-lead or sales follow-up is clogged, pouring more ad spend or leads into the front only creates waste and leaves downstream capacity completely unused.",
    breakdown: {
      label: "Core principles of flow",
      points: [
        "High Demand Potential: Pumping more leads into a constricted pipe drops conversion efficiency.",
        "Narrowest Point: Growth is capped by whichever layer is leaking most.",
        "Fix Constraint First: Unblock the narrowest point first, and overall revenue flow immediately expands.",
      ],
    },
    takeaway:
      "Flow = width of the bottleneck. Fix the constraint first, then flow increases.",
    actionCta: "Find your narrowest point",
    actionHref: "/#growth-audit",
  },
  {
    id: "strategy-highest-return",
    step: "03",
    badge: "Strategic Leverage",
    title: "Strategy is where you put your time",
    subhead: "Limited time and money. Unlimited options.",
    imageUrl:
      "https://vibe.filesafe.space/1797406855886078559/attachments/b108ef6c-565d-4836-94ac-cdca9cbcccc6.png",
    icon: TrendingUp,
    summary:
      "You have limited hours and budget, but unlimited tactical distractions. Every 'yes' carries an opportunity cost. True strategy isn't doing more things — it's isolating and attacking the single highest-return constraint.",
    breakdown: {
      label: "Resource allocation strategy",
      points: [
        "Highest Return Curve: Focused execution on the primary revenue bottleneck yields outsized gains.",
        "Medium & Low Traps: Busywork, minor cosmetic tweaks, and shiny new tools dilute focus and yield flat curves.",
        "Ruthless Prioritization: Every week, prioritize fixes strictly by revenue impact before touching code or copy.",
      ],
    },
    takeaway:
      "Every yes has an opportunity cost. Choose the highest-return constraint.",
    actionCta: "See the managed offer",
    actionHref: "/#build",
  },
  {
    id: "flywheel-system",
    step: "04",
    badge: "The Operating Flywheel",
    title: "The self-improving system",
    subhead: "Find the bottleneck. Fix it. Then find the next one.",
    imageUrl:
      "https://vibe.filesafe.space/1797406855886078559/attachments/6870aac0-4e3e-4bab-a5d7-d7d7203c5b70.png",
    icon: RefreshCw,
    summary:
      "A growth machine isn't static. It is an operating loop designed for speed: Bottleneck → Clarity → Data → Decision → System → Repeat. Each rotation removes friction and strengthens the underlying asset.",
    breakdown: {
      label: "The 6-stage flywheel",
      points: [
        "1. Bottleneck & 2. Clarity: Spot the constraint and define the exact root cause.",
        "3. Data & 4. Decision: Look at real numbers (cost per booked call, pipeline velocity) to make clear decisions.",
        "5. System & 6. Repeat: Lock the fix into documented SOPs and automations, then cycle again with speed.",
      ],
    },
    takeaway:
      "Speed is the flywheel's fuel. Empowerment through self-improving systems.",
    actionCta: "Run the online growth audit",
    actionHref: "/#growth-audit",
  },
  {
    id: "small-cycles-progress",
    step: "05",
    badge: "Compounding Velocity",
    title: "Small cycles. Real progress.",
    subhead: "You don't need a perfect plan. You need more completed cycles.",
    imageUrl:
      "https://vibe.filesafe.space/1797406855886078559/attachments/a929099c-6876-4f40-b49a-0142906ad0f1.png",
    icon: Zap,
    summary:
      "Perfectionism kills growth. Real scale in influence, impact, and income comes from rapid, completed feedback loops. Each completed cycle produces clearer data, a better decision, and a stronger system.",
    breakdown: {
      label: "How momentum compounds",
      points: [
        "Cycle 1 Foundation: Establishing baseline tracking and stabilizing the core acquisition offer.",
        "Cycles 2 & 3 Optimization: Automating speed-to-lead and training team members on daily SOPs.",
        "Cycle 4+ Scale: A self-improving machine producing predictable revenue with owner freedom.",
      ],
    },
    takeaway: "Each cycle: clearer data, better decision, stronger system.",
    actionCta: "Book a Growth Audit",
    actionHref: "/#book-session",
  },
];

export const ProcessInfographs = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = INFOGRAPHS[activeIndex];

  return (
    <div className="space-y-12">
      {/* Tab Navigation Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
        {INFOGRAPHS.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className={`group relative flex items-center gap-2 rounded-full px-4 py-2.5 text-xs md:text-sm font-semibold transition-all ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-[0_0_20px_-5px_hsl(var(--primary))] scale-105"
                  : "bg-card border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary/10"
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-mono font-bold ${
                  isSelected
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-secondary/40 text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {item.step}
              </span>
              <span className="hidden sm:inline">{item.badge}</span>
              <span className="sm:hidden">{item.badge.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Active Infographic Showcase Card */}
      <div className="rounded-3xl border-2 border-primary/30 bg-card/80 backdrop-blur-sm p-6 md:p-10 shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Graphic display with modal zoom */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative group w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-border/60 bg-secondary/10 shadow-lg">
              <img
                src={active.imageUrl}
                alt={`${active.title} — Growth Monster Process Infographic`}
                className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                loading="lazy"
              />

              {/* Lightbox Trigger Overlay */}
              <Dialog>
                <DialogTrigger asChild>
                  <button className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-background/90 hover:bg-background text-foreground border border-border/80 px-3.5 py-1.5 text-xs font-semibold shadow-md backdrop-blur transition-all hover:scale-105">
                    <Maximize2 className="h-3.5 w-3.5 text-primary" />
                    Enlarge visual
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-4 md:p-6 bg-card">
                  <DialogHeader className="mb-2">
                    <DialogTitle className="text-xl font-bold font-display">
                      {active.title}
                    </DialogTitle>
                    <p className="text-sm text-muted-foreground">
                      {active.subhead}
                    </p>
                  </DialogHeader>
                  <div className="flex justify-center rounded-xl overflow-hidden bg-secondary/5 border border-border/50 p-2">
                    <img
                      src={active.imageUrl}
                      alt={active.title}
                      className="max-h-[75vh] w-auto object-contain rounded-lg"
                    />
                  </div>
                  <p className="text-center text-xs text-muted-foreground mt-2 italic">
                    {active.takeaway}
                  </p>
                </DialogContent>
              </Dialog>
            </div>

            <p className="mt-3 text-xs text-muted-foreground flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-primary" />
              Click "Enlarge visual" for full resolution
            </p>
          </div>

          {/* Right: Detailed Narrative & Takeaways */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
                  <active.icon className="h-3.5 w-3.5" />
                  Step {active.step} · {active.badge}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground font-display leading-tight mb-2">
                {active.title}
              </h3>
              <p className="text-base md:text-lg text-primary font-medium mb-4">
                {active.subhead}
              </p>

              <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-6">
                {active.summary}
              </p>

              <div className="rounded-2xl border border-border/60 bg-secondary/5 p-5 space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
                  {active.breakdown.label}
                </p>
                <ul className="space-y-2.5">
                  {active.breakdown.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground leading-relaxed">
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-3.5 text-xs text-foreground font-medium italic text-center">
                "{active.takeaway}"
              </div>
            </div>

            {/* Stepper Controls & CTA */}
            <div className="pt-4 border-t border-border/50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === 0 ? INFOGRAPHS.length - 1 : prev - 1,
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary/10 transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Previous
                </button>
                <button
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === INFOGRAPHS.length - 1 ? 0 : prev + 1,
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary/10 transition-colors"
                >
                  Next <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <Button
                asChild
                size="sm"
                className="rounded-full font-semibold px-5"
              >
                <a href={active.actionHref}>
                  {active.actionCta}
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Thumbnail Preview for all 5 Infographs */}
      <div className="space-y-4">
        <p className="text-xs font-mono uppercase tracking-widest text-center text-muted-foreground">
          All 5 stages of the Growth Monster methodology
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {INFOGRAPHS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col items-center rounded-2xl border p-3 text-left transition-all ${
                  isSelected
                    ? "border-primary bg-primary/10 shadow-md ring-2 ring-primary/30"
                    : "border-border/60 bg-card hover:border-primary/40 hover:bg-secondary/5"
                }`}
              >
                <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-secondary/10 mb-2 border border-border/40">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-1.5 left-1.5 rounded-md bg-background/90 px-1.5 py-0.5 text-[10px] font-mono font-bold text-foreground backdrop-blur">
                    {item.step}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                  {item.title}
                </span>
                <span className="text-[10px] text-muted-foreground line-clamp-1">
                  {item.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* On the home page this is an H2 section; on /process it is the page's H1. */
export const ProcessInfographsSection = ({
  asPageHeading = false,
}: {
  asPageHeading?: boolean;
}) => {
  const Heading = asPageHeading ? "h1" : "h2";
  return (
    <section
      id="process"
      className="scroll-mt-24 py-16 md:py-24 border-b border-border/40 bg-secondary/5 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-14">
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary mb-4">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Why Us — Our Process in 5 Infographics
          </span>
          <Heading className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground font-display">
            The architecture of a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              self-improving system
            </span>
          </Heading>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Growth isn't magic or endless hustle. It's identifying your single
            narrowest constraint, unblocking it, and compounding rapid cycles so
            the business runs without you.
          </p>
        </div>

        <ProcessInfographs />

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Ready to find where your machine is capped right now?
          </p>
          <div className="inline-flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              asChild
              className="rounded-full px-7 font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))]"
            >
              <a href="/#growth-audit">
                Run the 2-minute growth audit
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="rounded-full px-7 font-semibold border-primary/30 hover:bg-primary/10 hover:text-primary"
            >
              <a href="/#book-session">Book a Growth Audit</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
