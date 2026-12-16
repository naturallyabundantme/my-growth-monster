import { ArrowRight, CheckCircle2, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";
import type { OpportunityPoint } from "@/lib/closerFramework";

interface OpportunityStepProps {
  opportunities: OpportunityPoint[];
  priority: string;
  onPriority: (v: string) => void;
}

export const OpportunityStep = ({
  opportunities,
  priority,
  onPriority,
}: OpportunityStepProps) => (
  <div className="space-y-4">
    {opportunities.map((point, i) => {
      const active = priority === point.headline;
      return (
        <div
          key={point.id}
          className={cn(
            "rounded-2xl border p-5 transition-all",
            active
              ? "border-primary/60 bg-primary/5"
              : "border-border/60 bg-secondary/5",
          )}
        >
          <button
            type="button"
            onClick={() => onPriority(active ? "" : point.headline)}
            className="flex w-full items-start justify-between gap-3 text-left"
          >
            <span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                Point {i + 1}
              </span>
              <span className="mt-1 block text-base font-bold leading-snug text-foreground">
                {point.headline}
              </span>
              <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground">
                {point.promise}
              </span>
            </span>
            {active ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            ) : (
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
            )}
          </button>

          <div className="mt-3.5 space-y-1.5 rounded-xl border border-border/50 bg-background/60 p-3.5">
            <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <Lightbulb className="h-3 w-3 text-primary" /> Epiphany bridge
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">The belief:</span>{" "}
              {point.bridge.before}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">
                What actually happens:
              </span>{" "}
              {point.bridge.turn}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">
                What changes:
              </span>{" "}
              {point.bridge.after}
            </p>
          </div>
        </div>
      );
    })}

    <p className="text-xs text-muted-foreground">
      Pick the one that would change the most for you — we'll build the session
      around it.
    </p>
  </div>
);
