import React, { useState } from "react";
import {
  CalendarClock,
  Target,
  LineChart,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  Users,
  ClipboardList,
  CheckCircle2,
} from "lucide-react";

interface SessionStep {
  id: number;
  label: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  icon: React.ElementType;
  tips: string[];
}

export const SESSION_STEPS: SessionStep[] = [
  {
    id: 1,
    label: "Step 1",
    title: "Set the Scene",
    subtitle: "60 minutes, focused, and ready to map your next 90 days",
    image:
      "https://vibe.filesafe.space/1797406855886078559/assets/03c7d32b-6b08-4c28-8d09-3f9ea10292db.png",
    description:
      "Your Growth Roadmap Session is a focused 60-minute planning sprint. Bring your team (or just yourself), your numbers, and your biggest growth questions. We open with the Strategy, Systems & Culture pillars and map where you are right now — so every decision that follows is grounded in reality, not guesswork.",
    icon: CalendarClock,
    tips: [
      "Block out a full 60 minutes with zero distractions",
      "Have your current revenue and lead numbers ready",
      "Invite your team — the session works best together",
    ],
  },
  {
    id: 2,
    label: "Step 2",
    title: "Review 3 Pillars",
    subtitle: "Strategy, Systems & Culture — where are you now?",
    image:
      "https://vibe.filesafe.space/1797406855886078559/assets/e271d379-e022-44c9-9e15-bc7bfaa89f90.png",
    description:
      "Before you set a single goal, we review the three pillars that drive every service business: Strategy (where you're going and what's blocking you), Systems & Processes (how work gets done), and Team & Culture (who owns what). An honest audit here is what turns the goals below into something mathematical rather than aspirational.",
    icon: Users,
    tips: [
      "Review all three pillars — not just the one you enjoy",
      "Be brutally honest about bottlenecks and gaps",
      "Capture notes per pillar so the goals are evidence-based",
    ],
  },
  {
    id: 3,
    label: "Step 3",
    title: "Define Your 3 Goals",
    subtitle: "Pick the three moves that matter most this sprint",
    image:
      "https://vibe.filesafe.space/1797406855886078559/assets/96310610-f5b5-4ec8-95d4-92ac26675468.png",
    description:
      "With your pillars reviewed, we narrow the noise down to three sharp 90-day goals. Each one gets an owner, a due date, the concrete actions behind it, and the KPI that proves it's working. This is the heart of the Goal Builder below — and the exact format we use with every My Growth Monster client.",
    icon: Target,
    tips: [
      "Choose goals across all three pillars, not just one",
      "Keep each goal specific enough to know when it's done",
      "Assign an owner so accountability is crystal clear",
    ],
  },
  {
    id: 4,
    label: "Step 4",
    title: "Assign KPIs",
    subtitle: "Attach the metric that proves each goal is working",
    image:
      "https://vibe.filesafe.space/1797406855886078559/assets/cf606300-9386-4b1c-925b-9b649a194c25.png",
    description:
      "A goal without a KPI is just a wish. For each of your three goals, we attach a single leading and lagging metric — the number you'll check daily and weekly to know whether the actions are moving the needle. This is what turns a plan into a machine you can actually steer.",
    icon: ClipboardList,
    tips: [
      "One primary KPI per goal — measurability is everything",
      "Leading (inputs) and lagging metrics (results)",
      "Set target metrics so you know what 'done' looks like",
    ],
  },
  {
    id: 5,
    label: "Step 5",
    title: "Track & Execute Daily",
    subtitle: "From roadmap to daily inputs that move the needle",
    image:
      "https://vibe.filesafe.space/1797406855886078559/assets/03fc1068-ea99-4c19-a9b2-226a222a538d.png",
    description:
      "The roadmap lives or dies on daily execution. We set up your tracking — the Daily Input Tracker and Growth Tracking Spreadsheet — so you can see exactly which daily activities drive which results. Log your inputs, watch the KPIs respond, and adjust before the sprint ends. That's how a roadmap becomes a machine.",
    icon: LineChart,
    tips: [
      "Log inputs daily — consistency beats intensity",
      "Review your KPIs weekly, not just at day 90",
    ],
  },
  {
    id: 6,
    label: "Step 6",
    title: "Repeat in 90 Days",
    subtitle: "Track long term on the CEO Dashboard",
    image:
      "https://vibe.filesafe.space/1797406855886078559/assets/e20b2a06-85a3-4816-893b-9a8a37db5828.png",
    description:
      "A single sprint is just the start. At day 90, we review what worked, what didn't, and roll the next sprint on the CEO Dashboard — your long-term command centre for tracking every KPI, sprint after sprint. This is how a one-off plan becomes a repeatable growth system you run quarter after quarter.",
    icon: CheckCircle2,
    tips: [
      "Book a 90-day review before the sprint ends",
      "Carry forward the wins, retire what didn't work out",
      "Use the CEO Dashboard to stay on course long term",
    ],
  },
];

const OVERVIEW_ICONS = [
  { icon: Users, label: "Set the scene" },
  { icon: ClipboardList, label: "Review 3 pillars" },
  { icon: Target, label: "Set 3 goals" },
  { icon: LineChart, label: "Assign KPIs" },
  { icon: CheckCircle2, label: "Repeat in 90 days" },
];

export const RoadmapSessionGuide: React.FC = () => {
  const [active, setActive] = useState(0);
  const step = SESSION_STEPS[active];
  const Icon = step.icon;

  const goNext = () =>
    setActive((p) => Math.min(p + 1, SESSION_STEPS.length - 1));
  const goPrev = () => setActive((p) => Math.max(p - 1, 0));

  return (
    <section
      id="session-guide"
      className="scroll-mt-24 rounded-3xl border border-border bg-card overflow-hidden shadow-lg"
    >
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 md:p-8 border-b border-border bg-secondary/40">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold text-primary uppercase tracking-wider">
              Visual Walkthrough
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold font-display text-foreground tracking-tight">
              Your Growth Roadmap Session
            </h3>
          </div>
        </div>
        <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
          See exactly what a planning session looks like before you start —
          images and a guide for running your own 60-minute roadmap sprint.
        </p>
      </div>

      {/* Overview chips */}
      <div className="flex flex-wrap items-center gap-3 px-6 md:px-8 py-5 border-b border-border/60 bg-background/40">
        {OVERVIEW_ICONS.map((item, i) => (
          <React.Fragment key={i}>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-xs font-semibold border border-border">
              <item.icon className="w-3.5 h-3.5 text-primary" />
              {item.label}
            </span>
            {i < OVERVIEW_ICONS.length - 1 && (
              <ChevronRight className="w-4 h-4 text-muted-foreground/50 hidden sm:block" />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step content */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Image */}
        <div className="relative bg-secondary/30 p-4 md:p-6 lg:p-8 flex items-center justify-center min-h-[260px] lg:min-h-[420px]">
          <img
            src={step.image}
            alt={`${step.title} — ${step.subtitle}`}
            className="rounded-2xl border border-border shadow-xl w-full h-auto object-cover max-h-[460px]"
            loading={active === 0 ? "eager" : "lazy"}
          />
          <span className="absolute top-6 left-6 md:top-8 md:left-8 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold font-mono shadow-lg">
            {step.label}
          </span>
        </div>

        {/* Copy + controls */}
        <div className="p-6 md:p-8 lg:p-10 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <h4 className="text-lg md:text-xl font-bold font-display text-foreground tracking-tight">
              {step.title}
            </h4>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {step.description}
          </p>

          {/* Tips */}
          <div className="rounded-2xl bg-muted/50 border border-border p-4 md:p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-primary" />
              Session Tips
            </div>
            <ul className="space-y-2.5">
              {step.tips.map((tip, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-4 pt-2 mt-auto">
            <button
              type="button"
              onClick={goPrev}
              disabled={active === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm font-semibold hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Previous</span>
            </button>

            {/* Progress dots */}
            <div className="flex items-center gap-2">
              {SESSION_STEPS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Go to ${s.label}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    i === active
                      ? "w-8 bg-primary"
                      : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>

            {active === SESSION_STEPS.length - 1 ? (
              <a
                href="#workshop"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-95 transition-all shadow-md shadow-primary/20 cursor-pointer"
              >
                <span>Growth Roadmap Builder</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-95 transition-all shadow-md shadow-primary/20 cursor-pointer"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
