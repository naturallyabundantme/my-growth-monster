import React from "react";
import {
  FileSpreadsheet,
  Layers,
  Workflow,
  ListChecks,
  Compass,
  Sparkles,
  ShieldCheck,
  ExternalLink,
  Gift,
  Gauge,
  Bot,
} from "lucide-react";

interface Deliverable {
  title: string;
  subtitle: string;
  tag: string;
  icon: React.ElementType;
  desc: string;
  url: string;
}

const STEPS: Deliverable[] = [
  {
    title: "90-Day Growth Roadmap AI Gem",
    subtitle: "Asset 1 · AI Growth Coach",
    tag: "AI Tool",
    icon: Bot,
    desc: "A custom AI trained on the Growth Monster framework. Paste your Strategy, Systems & Team notes and your 3 goals — it pressure-tests them, suggests sharper actions, and flags the KPIs you're missing. Think of it as a growth strategist on call, 24/7.",
    url: "https://gemini.google.com/gem/13cM05V-0Sq0D8AkARF0gLE853ceWYBLM?usp=sharing",
  },
  {
    title: "90-Day Growth Roadmap Master File",
    subtitle: "Asset 2 · Visual Breakdown",
    tag: "Google Drive",
    icon: Layers,
    desc: "The complete visual blueprint and execution roadmap for scaling across Strategy, Systems & Culture.",
    url: "https://drive.google.com/file/d/1Eiz4c_paSR_qoqVN2xEZvk9M3sjJSjsz/view?usp=drive_link",
  },
  {
    title: "60-Minute Plan Session Process Breakdown (SOP)",
    subtitle: "Asset 3 · Run Your Planning Session",
    tag: "Google Doc",
    icon: ListChecks,
    desc: "The step-by-step standard operating procedure for running a focused 60-minute planning session that produces your 90-day roadmap.",
    url: "https://docs.google.com/document/d/1EgwHfaUsYNp7rcWEXfxm5XYsAigD1KhfjHvwpMBHIFA/copy",
  },
  {
    title: "Example Guide for the 90-Day Roadmap",
    subtitle: "Asset 4 · See It Worked Out",
    tag: "Google Doc",
    icon: Compass,
    desc: "A fully worked example roadmap showing how the framework comes together — use it as a reference template when building your own.",
    url: "https://docs.google.com/document/d/1bqK4u-Fqld_kmA4N8-2xLvfBX2-B7s0iToTCKjeoA7Q/copy",
  },
  {
    title: "Goal Setting & KPIs Master Sheet",
    subtitle: "Asset 5 · Set Your 90-Day Targets",
    tag: "Google Sheets",
    icon: Gauge,
    desc: "Calculate the exact daily inputs, deal volume, and revenue targets required for your 90-day growth sprint.",
    url: "https://docs.google.com/spreadsheets/d/1QhcZqGzhK2ETW34H8quV6iHKZDxUtMufecXF9NZCDRk/copy",
  },
  {
    title: "Daily Input & Activity Tracker",
    subtitle: "Asset 6 · Track Daily Execution",
    tag: "Google Sheets",
    icon: FileSpreadsheet,
    desc: "Log outbound dials, qualified leads, sales calls held, and daily revenue to keep your sprint on track.",
    url: "https://docs.google.com/spreadsheets/d/1tlCAmguJmmx8Af1URCryk4mDfaulfTQwbEadzoQGeMQ/copy",
  },
];

const BONUSES: Deliverable[] = [
  {
    title: "CEO Growth Dashboard",
    subtitle: "Bonus · Works Between Your 90-Day Sprints",
    tag: "Google Sheets",
    icon: FileSpreadsheet,
    desc: "High-level metrics, revenue tracking, and weekly team scorecard for executive visibility — the command center you run between growth sprints.",
    url: "https://docs.google.com/spreadsheets/d/1v4-NLgZfSCr6ZdxWRcqIXHyjn1OvHgXKOcJOnEUA-Ho/copy",
  },
  {
    title: "CEO Dashboard Implementation Guide",
    subtitle: "Bonus · Setup SOP",
    tag: "Google Doc",
    icon: Workflow,
    desc: "Detailed step-by-step setup instructions and operating procedures for wiring your CEO Growth Dashboard.",
    url: "https://docs.google.com/document/d/1yMyOXk6ncwLZSphwGa0MrDkI87Qm5ZoZ72LgaU6SdB0/copy",
  },
  {
    title: "Offer Creation Playbook",
    subtitle: "Bonus · Framework",
    tag: "Google Doc",
    icon: ListChecks,
    desc: "How to craft Grand Slam Offers, structure bonuses, and engineer de-risked guarantee offers.",
    url: "https://docs.google.com/document/d/1WXdMSgDjj4fWPhgg-myhQt2vDCvbTxaWBxJPYGTFBSw/copy",
  },
  {
    title: "Lead Generation SOP & Playbook",
    subtitle: "Bonus · Lead Gen Playbook",
    tag: "Google Doc",
    icon: Sparkles,
    desc: "Multi-channel lead generation strategies, campaign setups, and outbound outreach protocols.",
    url: "https://docs.google.com/document/d/1w3QdBCGznVic_cJ1_ZFWHADF315evAnDAP0Y7Q5a0yw/copy",
  },
  {
    title: "Pricing Strategies Guide",
    subtitle: "Bonus · Strategy Playbook",
    tag: "Google Doc",
    icon: Compass,
    desc: "Pricing models, tier architecture, and value-based pricing tactics for rapid growth.",
    url: "https://docs.google.com/document/d/1-rR9BIt5ZM8A5LjrNRI4KbI2RVb3p7LDYkUOR5dAhfs/copy",
  },
  {
    title: "Business Growth Visual Process Map",
    subtitle: "Bonus · Visual Blueprint",
    tag: "External Link",
    icon: Workflow,
    desc: "A complete visual process map showing the end-to-end growth engine — strategy, systems, and culture wired together in one shareable blueprint.",
    url: "https://go.mygrowth.monster/vpm",
  },
];

const DeliverableCard: React.FC<{ item: Deliverable }> = ({ item }) => (
  <div className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-4 hover:border-primary/40 transition-colors shadow-sm">
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
          <item.icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-base font-bold font-display text-foreground">
            {item.title}
          </h3>
          <div className="text-[11px] font-mono text-primary mt-0.5">
            {item.subtitle}
          </div>
        </div>
      </div>
      <span className="px-2.5 py-1 rounded-full bg-muted text-muted-foreground text-[10px] font-mono font-bold border border-border shrink-0">
        {item.tag}
      </span>
    </div>

    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>

    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-95 transition-all shadow-md shadow-primary/20 cursor-pointer"
    >
      <span>Open Template / Resource</span>
      <ExternalLink className="w-4 h-4" />
    </a>
  </div>
);

export const DELIVERABLES = [...STEPS, ...BONUSES];

export const RoadmapDeliverablesSection: React.FC = () => {
  return (
    <section id="deliverables" className="scroll-mt-24 space-y-12">
      {/* Section header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          Your Free Growth Roadmap
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold font-display text-foreground tracking-tight">
          Asset 1 → 6, Plus Bonuses
        </h2>
        <p className="text-sm md:text-base text-muted-foreground mt-2">
          Work through the six roadmap assets in order, then unlock the bonuses
          — including the CEO Dashboard that runs between your 90-day sprints.
        </p>
      </div>

      {/* Growth Roadmap Steps 1-3 */}
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground font-extrabold font-display text-sm shrink-0">
            ✓
          </span>
          <h3 className="text-xl md:text-2xl font-extrabold font-display text-foreground tracking-tight">
            The Growth Roadmap — Assets 1 → 6
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl border-2 border-primary/40 bg-gradient-to-b from-primary/10 to-card p-6 flex flex-col gap-4 shadow-lg shadow-primary/10"
            >
              <div className="absolute -top-3 -left-2 w-12 h-12 rounded-xl bg-primary text-primary-foreground font-extrabold font-display text-lg flex items-center justify-center shadow-lg shadow-primary/30">
                {String(idx + 1).padStart(2, "0")}
              </div>

              <div className="flex items-center gap-3 pt-6">
                <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-[10px] font-mono font-bold border border-border shrink-0">
                  {item.tag}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold font-display text-foreground">
                  {item.title}
                </h3>
                <div className="text-[11px] font-mono text-primary mt-0.5">
                  {item.subtitle}
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.desc}
              </p>

              <a
                href={item.url}
                className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-95 transition-all shadow-md shadow-primary/20 cursor-pointer"
              >
                <span>Open Asset {idx + 1}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Bonuses — Keep Historical Records (CEO Dashboard) */}
      <div id="ceo-dashboard" className="space-y-5 scroll-mt-24">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-secondary border border-border text-foreground shrink-0">
            <Gift className="w-4 h-4" />
          </span>
          <h3 className="text-xl md:text-2xl font-extrabold font-display text-foreground tracking-tight">
            Bonuses
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BONUSES.map((item, idx) => (
            <DeliverableCard key={idx} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
