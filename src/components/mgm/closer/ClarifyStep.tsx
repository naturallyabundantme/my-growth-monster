import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Chip } from "@/components/mgm/closer/ui";
import { PAIN_DURATION_OPTIONS, TRIED_OPTIONS } from "@/lib/closerFramework";

interface ClarifyStepProps {
  painTarget: string;
  onPainTarget: (v: string) => void;
  painDuration: string;
  onPainDuration: (v: string) => void;
  tried: string[];
  onToggleTried: (v: string) => void;
}

export const ClarifyStep = ({
  painTarget,
  onPainTarget,
  painDuration,
  onPainDuration,
  tried,
  onToggleTried,
}: ClarifyStepProps) => (
  <div className="space-y-6">
    <div className="space-y-1.5">
      <Label htmlFor="closer-pain" className="text-sm font-semibold">
        What's the number you want to move most right now?
      </Label>
      <Input
        id="closer-pain"
        type="text"
        placeholder="e.g. booked calls per week, cost per lead, close rate"
        value={painTarget}
        onChange={(e) => onPainTarget(e.target.value)}
        className="rounded-lg border-border bg-background focus:border-primary"
      />
    </div>

    <div className="space-y-2.5">
      <p className="text-sm font-semibold text-foreground">
        How long has it been stuck?
      </p>
      <div className="flex flex-wrap gap-2">
        {PAIN_DURATION_OPTIONS.map((opt) => (
          <Chip
            key={opt}
            active={painDuration === opt}
            onClick={() => onPainDuration(painDuration === opt ? "" : opt)}
          >
            {opt}
          </Chip>
        ))}
      </div>
    </div>

    <div className="space-y-2.5">
      <p className="text-sm font-semibold text-foreground">
        What have you already tried?
      </p>
      <div className="flex flex-wrap gap-2">
        {TRIED_OPTIONS.map((opt) => (
          <Chip
            key={opt}
            active={tried.includes(opt)}
            onClick={() => onToggleTried(opt)}
          >
            {opt}
          </Chip>
        ))}
      </div>
    </div>
  </div>
);
