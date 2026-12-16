import React from "react";
import { ListOrdered } from "lucide-react";
import { FunnelStage } from "./types";
import { STATUS_PILL, STATUS_LABEL } from "./FunnelVisual";

interface PriorityListProps {
  stages: FunnelStage[];
}

export const PriorityList: React.FC<PriorityListProps> = ({ stages }) => {
  const ordered = [...stages].sort((a, b) => a.priority - b.priority);

  return (
    <div className="rounded-2xl border border-primary/30 bg-card p-5 sm:p-6 shadow-lg">
      <div className="flex items-center gap-2 mb-1">
        <ListOrdered className="w-5 h-5 text-primary" />
        <h2 className="text-base font-extrabold font-display text-foreground">
          Every step, in the order to fix it
        </h2>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        Work top to bottom. Fixing an upstream step makes every step below it
        easier.
      </p>
      <ol className="space-y-2.5">
        {ordered.map((s) => (
          <li
            key={s.id}
            className="flex items-start gap-3 p-3 rounded-xl border border-border bg-background/40"
          >
            <div className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/15 border border-primary/30 text-sm font-black text-primary">
              {s.priority}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-foreground">
                  {s.stageName}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${STATUS_PILL[s.status]}`}
                >
                  {STATUS_LABEL[s.status]}
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">
                  {s.conversionRate}% vs {s.targetRate}% target
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {s.nextStep}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};
