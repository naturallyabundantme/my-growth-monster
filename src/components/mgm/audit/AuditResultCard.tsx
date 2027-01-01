import { Button } from "@/components/ui/button";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  RotateCcw,
  TrendingUp,
} from "lucide-react";
import type { AuditResult } from "@/lib/growthAudit";
import { AuditStageResult } from "@/components/mgm/audit/AuditStageResult";

const aud = (n: number) =>
  `A$${n.toLocaleString("en-AU", { maximumFractionDigits: 0 })}`;

interface Props {
  result: AuditResult;
  onReset: () => void;
}

export const AuditResultCard = ({ result, onReset }: Props) => {
  const broken = result.hasBottleneck;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="rounded-3xl border-2 border-primary/30 bg-card p-7 shadow-2xl md:p-10">
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
              <Activity className="h-3.5 w-3.5" /> Audit complete
            </span>
            <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
              From enquiry to customer, you're{" "}
              <span className={result.health.tone}>
                {result.health.label.toLowerCase()}
              </span>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Each stage checked against the targets in our checklists.
            </p>
          </div>
          <div className="flex shrink-0 items-end gap-1">
            <span className="font-display text-6xl font-extrabold tracking-tight text-foreground">
              {result.overall}
            </span>
            <span className="pb-2 text-lg text-muted-foreground">/100</span>
          </div>
        </div>

        {/* Where they are, and the rung that fits that stage */}
        <AuditStageResult result={result} />

        {/* Stage chain */}
        <ol className="mb-9 space-y-3">
          {result.scored.map((s) => {
            const isTight = broken && s.id === result.bottleneckId;
            return (
              <li
                key={s.id}
                className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1 sm:grid-cols-[auto_11rem_1fr_7rem]"
              >
                <s.icon
                  className={`h-4 w-4 ${isTight ? "text-destructive" : "text-primary"}`}
                />
                <span className="text-sm font-medium text-foreground">
                  {s.label}
                </span>
                <div className="col-span-2 h-2 overflow-hidden rounded-full bg-secondary/20 sm:col-span-1">
                  <div
                    className={`h-full rounded-full ${isTight ? "bg-destructive/70" : "bg-primary"}`}
                    style={{ width: `${Math.max(s.pct, 4)}%` }}
                  />
                </div>
                <span
                  className="col-span-2 truncate text-xs text-muted-foreground sm:col-span-1 sm:text-right"
                  title={`${s.measured} · target: ${s.kpi}`}
                >
                  {s.measured.length > 16 ? `${s.pct}%` : s.measured}
                </span>
              </li>
            );
          })}
        </ol>

        <div
          className={`rounded-2xl border p-6 md:p-7 ${broken ? "border-destructive/30 bg-destructive/5" : "border-primary/30 bg-primary/5"}`}
        >
          <div className="mb-3 flex items-center gap-2">
            {broken ? (
              <AlertTriangle className="h-5 w-5 text-destructive" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-primary" />
            )}
            <span
              className={`font-mono text-xs uppercase tracking-widest ${broken ? "text-destructive" : "text-primary"}`}
            >
              {broken
                ? `Your tightest constraint: ${result.bottleneckLabel}`
                : "No broken stage"}
            </span>
          </div>
          <h4 className="mb-2 text-xl font-bold text-foreground md:text-2xl">
            {result.bottleneckTitle}
          </h4>
          <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
            {result.bottleneckWhy}
          </p>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground">
            {broken ? "Fix this first" : "Next move"}
          </p>
          <ul className="space-y-2.5">
            {result.fixes.map((fix) => (
              <li key={fix} className="flex items-start gap-2.5 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="leading-relaxed text-foreground">{fix}</span>
              </li>
            ))}
          </ul>
          {broken && (
            <p className="mt-4 flex items-center gap-2 border-t border-destructive/20 pt-3 text-xs text-muted-foreground">
              <BookOpenCheck className="h-4 w-4 text-primary" />
              Target:{" "}
              <span className="font-semibold text-foreground">
                {result.scored.find((s) => s.id === result.bottleneckId)?.kpi}
              </span>
              · Checklist:{" "}
              <span className="font-semibold text-foreground">
                {result.checklist}
              </span>
            </p>
          )}
        </div>

        {result.leak && result.leak.extraJobs > 0 && (
          <div className="mt-5 flex items-start gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-6">
            <TrendingUp className="mt-1 h-6 w-6 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-foreground">
                The leak in your own numbers
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                You're winning about{" "}
                <strong className="text-foreground">
                  {result.leak.currentJobs}
                </strong>{" "}
                customers a month. With {result.bottleneckLabel.toLowerCase()}{" "}
                on target, the same enquiries would give about{" "}
                <strong className="text-foreground">
                  {result.leak.fixedJobs}
                </strong>
                .
                {result.leak.extraRevenue !== null && (
                  <>
                    {" "}
                    That's roughly{" "}
                    <strong className="text-foreground">
                      {aud(result.leak.extraRevenue)}
                    </strong>{" "}
                    a month you're already paying to attract.
                  </>
                )}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                An estimate from the numbers you entered, not a promise of
                results.
              </p>
            </div>
          </div>
        )}

        {result.secondaryLabels.length > 0 && (
          <p className="mt-5 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Next in line:</span>{" "}
            {result.secondaryLabels.slice(0, 2).join(" and ")}. Fix one
            constraint at a time. Once the tightest one is fixed, the next one
            shows up, and you repeat.
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            asChild
            className="w-full rounded-full py-6 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))] sm:w-auto"
          >
            <a href={result.recommendation?.href ?? "#paid-audit"}>
              {result.recommendation?.ctaLabel ?? "Get the full A$997 audit"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="w-full rounded-full border-primary/30 py-6 text-base font-semibold hover:bg-primary/10 hover:text-primary sm:w-auto"
          >
            <a href="#build-plan">Get your growth plan</a>
          </Button>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Your stage, your answers and your tightest constraint travel with your
          growth plan request, so we start where you actually are.
        </p>

        <button
          onClick={onReset}
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <RotateCcw className="h-4 w-4" /> Retake the audit
        </button>
      </div>
    </div>
  );
};
