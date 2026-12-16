import React from "react";
import { Compass, Workflow, Users, ChevronRight } from "lucide-react";

export interface PillarItem {
  id: "strategy" | "systems" | "team";
  num: string;
  name: string;
  icon: any;
  questions: string[];
  placeholder: string;
}

export const PILLARS: PillarItem[] = [
  {
    id: "strategy",
    num: "01",
    name: "Strategy",
    icon: Compass,
    questions: [
      "What is your 90-day North Star revenue target?",
      "Where is your highest-margin, most de-risked offer?",
      "What is the single biggest strategic bottleneck blocking growth right now?",
    ],
    placeholder:
      "Capture your honest assessment of strategy — bottlenecks, strengths, and what must change in 90 days...",
  },
  {
    id: "systems",
    num: "02",
    name: "Systems & Processes",
    icon: Workflow,
    questions: [
      "Which manual tasks are currently stealing 10+ hours a week from the founder?",
      "Where in the client acquisition pipeline are qualified leads falling through the cracks?",
      "Do you have a turnkey CRM and automated speed-to-lead follow-up running 24/7?",
    ],
    placeholder:
      "Audit your workflows, lead capture pipelines, CRM automations, and operational friction points...",
  },
  {
    id: "team",
    num: "03",
    name: "Team & Culture",
    icon: Users,
    questions: [
      "Who owns lead generation, sales conversion, and client fulfillment?",
      "Are your SOPs documented clearly enough for a VA or team member to run without you?",
      "What is the team's weekly accountability rhythm and KPI scorecard review?",
    ],
    placeholder:
      "Assess team bandwidth, delegation readiness, SOP clarity, and accountability scorecards...",
  },
];

interface ReviewStepProps {
  activePillar: "strategy" | "systems" | "team";
  setActivePillar: (p: "strategy" | "systems" | "team") => void;
  strategyNotes: string;
  setStrategyNotes: (val: string) => void;
  systemsNotes: string;
  setSystemsNotes: (val: string) => void;
  teamNotes: string;
  setTeamNotes: (val: string) => void;
  pillarsReviewedCount: number;
  persistState: (partial?: any) => void;
}

export const RoadmapReviewStep: React.FC<ReviewStepProps> = ({
  activePillar,
  setActivePillar,
  strategyNotes,
  setStrategyNotes,
  systemsNotes,
  setSystemsNotes,
  teamNotes,
  setTeamNotes,
  pillarsReviewedCount,
  persistState,
}) => {
  const activePillarObj = PILLARS.find((p) => p.id === activePillar)!;

  const currentNotes =
    activePillar === "strategy"
      ? strategyNotes
      : activePillar === "systems"
        ? systemsNotes
        : teamNotes;

  const setCurrentNotes = (val: string) => {
    if (activePillar === "strategy") {
      setStrategyNotes(val);
      persistState({ strategyNotes: val });
    } else if (activePillar === "systems") {
      setSystemsNotes(val);
      persistState({ systemsNotes: val });
    } else {
      setTeamNotes(val);
      persistState({ teamNotes: val });
    }
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-2">
            <Compass className="w-3.5 h-3.5" />
            Step 01 · Diagnostic Review
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold font-display text-foreground tracking-tight">
            Review Your Strategy, Systems &amp; Team
          </h3>
          <p className="text-sm text-muted-foreground mt-1.5 max-w-2xl">
            Audit the three pillars before setting goals. Honest answers here
            make the goals below mathematical, not aspirational.
          </p>
        </div>
        <div className="text-xs text-muted-foreground font-mono">
          {pillarsReviewedCount}/3 pillars reviewed
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 my-6">
        {PILLARS.map((p) => {
          const isActive = activePillar === p.id;
          const Icon = p.icon;
          return (
            <button
              key={p.id}
              onClick={() => setActivePillar(p.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-muted border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              {p.name}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
              <activePillarObj.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-primary font-mono">
                Pillar {activePillarObj.num}
              </div>
              <div className="text-base font-bold font-display text-foreground">
                {activePillarObj.name}
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {activePillarObj.questions.map((q, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-muted/50 border border-border text-xs text-foreground/90"
              >
                <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{q}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <label className="block text-xs font-semibold text-foreground mb-1.5">
            Your {activePillarObj.name} notes
          </label>
          <textarea
            value={currentNotes}
            onChange={(e) => setCurrentNotes(e.target.value)}
            placeholder={activePillarObj.placeholder}
            rows={9}
            className="w-full px-4 py-3 rounded-2xl bg-muted/60 border border-border text-sm text-foreground leading-relaxed focus:outline-none focus:ring-2 focus:ring-primary resize-y"
          />
          <p className="text-[11px] text-muted-foreground mt-1.5">
            Saved locally in your browser as you work. Click "Save Workspace"
            below to lock it in.
          </p>
        </div>
      </div>
    </div>
  );
};
