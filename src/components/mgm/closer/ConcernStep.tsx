import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONCERNS } from "@/lib/closerFramework";

interface ConcernStepProps {
  concern: string;
  onConcern: (v: string) => void;
}

export const ConcernStep = ({ concern, onConcern }: ConcernStepProps) => (
  <div className="space-y-3">
    {CONCERNS.map((item) => {
      const active = concern === item.label;
      return (
        <div
          key={item.id}
          className={cn(
            "rounded-xl border px-4 py-3.5 transition-all",
            active
              ? "border-primary/60 bg-primary/5"
              : "border-border/60 bg-secondary/5",
          )}
        >
          <button
            type="button"
            onClick={() => onConcern(active ? "" : item.label)}
            className="flex w-full items-center justify-between gap-4 text-left"
          >
            <span className="text-sm font-medium text-foreground">
              {item.label}
            </span>
            {active ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
            ) : (
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            )}
          </button>
          {active && (
            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
              {item.answer}
            </p>
          )}
        </div>
      );
    })}
    <p className="text-xs text-muted-foreground">
      Tap the one you'd want handled before saying yes. Nothing here is a sales
      trap — it's the same answer we'd give on the call.
    </p>
  </div>
);
