import { ArrowRight } from "lucide-react";
import type { StageQuestion } from "@/lib/stageFinder";

interface Props {
  question: StageQuestion;
  value?: string;
  onPick: (optionId: string) => void;
}

/* One stage question. Answering it moves the audit on to the next step. */
export const AuditStageStep = ({ question, value, onPick }: Props) => (
  <div className="space-y-2.5">
    {question.options.map((opt) => {
      const selected = value === opt.id;
      return (
        <button
          key={opt.id}
          type="button"
          onClick={() => onPick(opt.id)}
          aria-pressed={selected}
          className={`group flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all ${
            selected
              ? "border-primary bg-primary/10"
              : "border-border/60 bg-secondary/5 hover:border-primary/50 hover:bg-primary/5"
          }`}
        >
          <span className="text-sm font-medium leading-relaxed text-foreground">
            {opt.label}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
        </button>
      );
    })}
  </div>
);
