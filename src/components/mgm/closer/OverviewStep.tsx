import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Chip } from "@/components/mgm/closer/ui";
import { ROOT_CAUSE_OPTIONS } from "@/lib/closerFramework";

interface OverviewStepProps {
  situationNow: string;
  onSituationNow: (v: string) => void;
  historyContext: string;
  onHistoryContext: (v: string) => void;
  rootCause: string;
  onRootCause: (v: string) => void;
}

export const OverviewStep = ({
  situationNow,
  onSituationNow,
  historyContext,
  onHistoryContext,
  rootCause,
  onRootCause,
}: OverviewStepProps) => (
  <div className="space-y-6">
    <div className="space-y-1.5">
      <Label htmlFor="closer-now" className="text-sm font-semibold">
        What's happening right now, in your words?
      </Label>
      <Textarea
        id="closer-now"
        rows={3}
        placeholder="e.g. We're busy delivering, but new enquiries have flattened and next month's pipeline is thin."
        value={situationNow}
        onChange={(e) => onSituationNow(e.target.value)}
        className="rounded-lg border-border bg-background focus:border-primary"
      />
    </div>

    <div className="space-y-1.5">
      <Label htmlFor="closer-history" className="text-sm font-semibold">
        What's happened over the last 12 months that got you here?
      </Label>
      <Textarea
        id="closer-history"
        rows={3}
        placeholder="e.g. We hired a marketer, ran an agency for six months, then pulled back when results were unclear."
        value={historyContext}
        onChange={(e) => onHistoryContext(e.target.value)}
        className="rounded-lg border-border bg-background focus:border-primary"
      />
    </div>

    <div className="space-y-2.5">
      <p className="text-sm font-semibold text-foreground">
        Why do you think you're here?
      </p>
      <div className="flex flex-wrap gap-2">
        {ROOT_CAUSE_OPTIONS.map((opt) => (
          <Chip
            key={opt}
            active={rootCause === opt}
            onClick={() => onRootCause(rootCause === opt ? "" : opt)}
          >
            {opt}
          </Chip>
        ))}
      </div>
    </div>
  </div>
);
