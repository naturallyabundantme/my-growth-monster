import type { MagnetQuestion } from "@/lib/leadMagnet";
import { cn } from "@/lib/utils";

interface QuestionFieldsProps {
  questions: MagnetQuestion[];
  answers: Record<string, string>;
  onChange: (id: string, value: string) => void;
  /** Tighter type + padding for narrow form cards. */
  dense?: boolean;
  className?: string;
}

export const QuestionFields = ({
  questions,
  answers,
  onChange,
  dense = false,
  className,
}: QuestionFieldsProps) => (
  <div className={cn("space-y-4", className)}>
    {questions.map((question, index) => (
      <fieldset key={question.id} className="space-y-2">
        <legend
          className={cn(
            "font-semibold text-foreground/80",
            dense ? "text-[11px]" : "text-xs",
          )}
        >
          {index + 1}. {question.label}
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {question.options.map((option) => {
            const selected = answers[question.id] === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange(question.id, option)}
                className={cn(
                  "rounded-lg border text-left font-medium transition-colors",
                  dense ? "px-2.5 py-2 text-[11px]" : "px-3 py-2 text-xs",
                  selected
                    ? "border-primary bg-primary/10 text-foreground shadow-sm"
                    : "border-border bg-background/60 text-muted-foreground hover:border-primary/50 hover:text-foreground",
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>
    ))}
  </div>
);

export default QuestionFields;
