import { Button } from "@/components/ui/button";
import { AlertTriangle, ArrowRight, Compass, Plus } from "lucide-react";
import type { AuditResult } from "@/lib/growthAudit";

interface Props {
  result: AuditResult;
}

/*
  Where they are on the ladder, then the rung that fits that stage. The numbers
  audit can reorder this recommendation (fix the bucket before ads), never
  inflate it.
*/
export const AuditStageResult = ({ result }: Props) => {
  const { stage, recommendation } = result;
  if (!stage || !recommendation) return null;

  return (
    <div className="mb-6 rounded-2xl border-2 border-primary/30 bg-primary/5 p-6 md:p-7">
      <div className="mb-3 flex items-center gap-2">
        <Compass className="h-5 w-5 text-primary" />
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          Your stage · {stage.step}
        </span>
      </div>
      <h4 className="text-xl font-bold text-foreground md:text-2xl">
        {stage.name}
      </h4>
      <p className="mt-1 text-sm font-semibold text-foreground">
        {stage.price}
      </p>

      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-foreground">
        What you told us
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {stage.pains.map((pain) => (
          <li
            key={pain}
            className="rounded-full border border-border/60 bg-card px-3 py-1 text-xs font-medium text-foreground"
          >
            {pain}
          </li>
        ))}
      </ul>

      <div className="mt-5 border-t border-primary/20 pt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
          Recommended for your stage
        </p>
        <p className="mt-1.5 text-lg font-bold text-foreground">
          {recommendation.name}{" "}
          <span className="text-sm font-semibold text-muted-foreground">
            · {recommendation.price}
          </span>
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {recommendation.why}
        </p>

        {recommendation.orderNote && (
          <p className="mt-3 flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-foreground">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
            {recommendation.orderNote}
          </p>
        )}

        {recommendation.addOn && (
          <div className="mt-3 rounded-xl border border-border/60 bg-card p-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Plus className="h-3.5 w-3.5" /> Add-on that fits your numbers
            </p>
            <p className="mt-1.5 text-sm font-bold text-foreground">
              {recommendation.addOn.name}{" "}
              <span className="font-semibold text-muted-foreground">
                · {recommendation.addOn.price}
              </span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {recommendation.addOn.why}
            </p>
          </div>
        )}

        <Button
          size="lg"
          asChild
          className="mt-5 w-full rounded-full py-6 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))] sm:w-auto"
        >
          <a href={recommendation.href}>
            {recommendation.ctaLabel}
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>

      {stage.closeCall && (
        <p className="mt-4 text-xs text-muted-foreground">
          Your answers sat between two stages, so we've recommended the smaller
          one. Better to start there than to be sold up.
        </p>
      )}
    </div>
  );
};
