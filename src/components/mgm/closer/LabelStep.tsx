import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle2, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AuditResult } from "@/lib/growthAudit";
import type { PainLabel } from "@/lib/closerFramework";

const REACTIONS = [
  "That's exactly it",
  "Close — but the real issue is different",
  "Not quite — I'd describe it differently",
];

interface LabelStepProps {
  painLabel: PainLabel;
  audit: AuditResult | null;
  labelReaction: string;
  onLabelReaction: (v: string) => void;
  labelNote: string;
  onLabelNote: (v: string) => void;
}

export const LabelStep = ({
  painLabel,
  audit,
  labelReaction,
  onLabelReaction,
  labelNote,
  onLabelNote,
}: LabelStepProps) => (
  <div className="space-y-6">
    <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-5 md:p-6">
      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-primary">
        <Target className="h-3.5 w-3.5" /> The label
      </span>
      <h4 className="mt-2.5 text-lg font-bold leading-snug text-foreground md:text-xl">
        {painLabel.label}
      </h4>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {painLabel.meaning}
      </p>
      {audit && (
        <p className="mt-3 border-t border-primary/20 pt-3 text-xs text-muted-foreground">
          Labelled from your audit:{" "}
          <span className="font-semibold text-foreground">
            {audit.hasBottleneck
              ? audit.bottleneckLabel
              : `no critical bottleneck (thinnest layer: ${audit.bottleneckLabel})`}
          </span>{" "}
          · {audit.overall}/100 · {audit.health.label}
        </p>
      )}
    </div>

    <div className="space-y-2.5">
      <p className="text-sm font-semibold text-foreground">
        Does that describe it?
      </p>
      <div className="space-y-2.5">
        {REACTIONS.map((opt) => {
          const active = labelReaction === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onLabelReaction(active ? "" : opt)}
              className={cn(
                "flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-all",
                active
                  ? "border-primary/60 bg-primary/5"
                  : "border-border/60 bg-secondary/5 hover:border-primary/40",
              )}
            >
              <span className="text-sm font-medium text-foreground">{opt}</span>
              {active ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
              ) : (
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              )}
            </button>
          );
        })}
      </div>
      {labelReaction && labelReaction !== REACTIONS[0] && (
        <Input
          type="text"
          placeholder="In your words, what's really going on?"
          value={labelNote}
          onChange={(e) => onLabelNote(e.target.value)}
          className="rounded-lg border-border bg-background focus:border-primary"
        />
      )}
    </div>
  </div>
);
