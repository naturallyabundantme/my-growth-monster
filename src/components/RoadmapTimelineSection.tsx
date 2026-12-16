import React from "react";
import { Check, CircleCheck, ArrowRight, BarChart } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface PhaseItem {
  days: string;
  phaseName: string;
  pillar: string;
  title: string;
  objective: string;
  deliverables: string[];
  kpis: { label: string; status: string }[];
}

interface TimelineProps {
  phases: PhaseItem[];
  selectedPhase: number;
  setSelectedPhase: (idx: number) => void;
  onOpenOptin: () => void;
}

export const RoadmapTimelineSection: React.FC<TimelineProps> = ({
  phases,
  selectedPhase,
  setSelectedPhase,
  onOpenOptin,
}) => {
  return (
    <section
      id="roadmap-steps"
      className="py-20 border-b border-border/40 scroll-mt-24"
    >
      <div className="container mx-auto px-4 max-w-6xl space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
            <BarChart className="w-3.5 h-3.5" />
            Chronological Implementation
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            The 90-Day Implementation Timeline
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mt-2">
            Every week has exact deliverables, eliminate-first bottlenecks, and
            mathematical target goals so your team is never guessing what to do
            next.
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
          {phases.map((p, idx) => (
            <button
              key={p.days}
              onClick={() => setSelectedPhase(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedPhase === idx
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {p.days}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
            <div>
              <div className="flex items-center gap-2.5 mb-1 flex-wrap">
                <span className="text-xs font-mono font-bold text-primary">
                  {phases[selectedPhase].days}
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="px-2 py-0.5 rounded-md bg-secondary text-foreground text-[11px] font-semibold">
                  {phases[selectedPhase].phaseName}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-primary/15 text-primary text-[11px] font-semibold">
                  {phases[selectedPhase].pillar}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-foreground">
                {phases[selectedPhase].title}
              </h3>
            </div>

            <div className="text-xs text-muted-foreground max-w-sm">
              <span className="font-semibold text-foreground">
                Core Objective:{" "}
              </span>
              {phases[selectedPhase].objective}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">
                Key Sprint Deliverables
              </h4>
              <div className="space-y-3">
                {phases[selectedPhase].deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50 border border-border/80 text-xs text-foreground"
                  >
                    <CircleCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">
                Accountability KPIs Measured
              </h4>
              <div className="space-y-3">
                {phases[selectedPhase].kpis.map((kpi, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border/80 text-xs"
                  >
                    <span className="font-medium text-foreground">
                      {kpi.label}
                    </span>
                    <span className="font-mono text-primary font-bold bg-primary/10 px-2.5 py-1 rounded-md border border-primary/20">
                      {kpi.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Ready to execute {phases[selectedPhase].days}?
                </span>
                <Button
                  size="sm"
                  onClick={onOpenOptin}
                  className="rounded-xl font-semibold"
                >
                  Deploy Phase <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
