import React from "react";
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FunnelStage, FunnelStageStatus } from "./types";
import { STATUS_PILL, STATUS_LABEL } from "./FunnelVisual";

export const findWorstStage = (stages: FunnelStage[]): FunnelStage | null => {
  const ranked = [...stages].sort((a, b) => a.priority - b.priority);
  return ranked.find((s) => s.status !== "HEALTHY") ?? null;
};

// Plain-English unit for the step below the bottleneck.
const UNIT: Record<string, string> = {
  "Ad Clicks": "clicks",
  "Landing Page Views": "landing page views",
  "Leads / Opt-ins": "leads",
  "VSL Watchers": "video watchers",
  "Calendar Page Views": "calendar views",
  "Booked Calls": "booked calls",
  "Showed Calls": "shows",
  "Closed Deals": "clients",
};

const VERDICT_TONE: Record<FunnelStageStatus, { card: string; text: string }> =
  {
    HEALTHY: {
      card: "border-emerald-500/40 bg-emerald-500/5",
      text: "text-emerald-400",
    },
    WATCH: {
      card: "border-amber-500/40 bg-amber-500/5",
      text: "text-amber-400",
    },
    BOTTLENECK: {
      card: "border-orange-500/40 bg-orange-500/5",
      text: "text-orange-400",
    },
    CRITICAL: {
      card: "border-rose-500/40 bg-rose-500/5",
      text: "text-rose-400",
    },
  };

interface AuditVerdictProps {
  stages: FunnelStage[];
  onSeeFixPlan: () => void;
  onEnterNumbers: () => void;
}

export const AuditVerdict: React.FC<AuditVerdictProps> = ({
  stages,
  onSeeFixPlan,
  onEnterNumbers,
}) => {
  const hasData = stages.some((s) => s.volume > 0);

  if (!hasData) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6 shadow-lg text-center">
        <Sparkles className="w-6 h-6 text-primary mx-auto" />
        <h2 className="text-lg font-extrabold font-display text-foreground mt-2">
          Add your numbers to see your bottleneck
        </h2>
        <p className="text-sm text-muted-foreground mt-1 max-w-md mx-auto leading-relaxed">
          We need at least one funnel number to work out where you're losing the
          most people.
        </p>
        <Button onClick={onEnterNumbers} className="mt-4 gap-1.5 font-bold">
          Enter my numbers
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    );
  }

  const worst = findWorstStage(stages);
  const healthy = stages.filter((s) => s.status === "HEALTHY").length;
  const watch = stages.filter((s) => s.status === "WATCH").length;
  const bottleneck = stages.filter((s) => s.status === "BOTTLENECK").length;
  const critical = stages.filter((s) => s.status === "CRITICAL").length;

  const top = stages[0];
  const bottom = stages[stages.length - 1];
  const overall =
    top && bottom && top.volume > 0
      ? Math.round((bottom.volume / top.volume) * 10000) / 100
      : 0;

  const ranked = [...stages].sort((a, b) => a.priority - b.priority);
  const fixes = ranked.filter((s) => s.status !== "HEALTHY").slice(0, 3);

  const worstIndex = worst ? stages.findIndex((s) => s.id === worst.id) : -1;
  const prevStage = worstIndex > 0 ? stages[worstIndex - 1] : null;
  const nextStage =
    worstIndex >= 0 && worstIndex < stages.length - 1
      ? stages[worstIndex + 1]
      : null;

  const atTarget =
    worst && prevStage
      ? Math.round((prevStage.volume * worst.targetRate) / 100)
      : 0;
  const extra = worst ? Math.max(0, atTarget - worst.volume) : 0;
  const unit = nextStage ? (UNIT[nextStage.stageName] ?? "people") : "clients";
  const tone = worst ? VERDICT_TONE[worst.status] : VERDICT_TONE.HEALTHY;

  return (
    <div className="space-y-4">
      {/* Verdict */}
      {worst ? (
        <div className={`rounded-2xl border ${tone.card} p-5 sm:p-6 shadow-lg`}>
          <div className="flex items-center gap-2">
            <AlertOctagon className={`w-5 h-5 ${tone.text}`} />
            <span
              className={`text-[11px] font-extrabold uppercase tracking-wider ${tone.text}`}
            >
              Your biggest bottleneck
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-foreground mt-1.5">
            {worst.stageName}
          </h2>
          <p className="text-sm text-foreground/80 mt-2 leading-relaxed max-w-2xl">
            {prevStage ? (
              <>
                Only{" "}
                <span className="font-bold text-foreground">
                  {worst.conversionRate}%
                </span>{" "}
                of the {prevStage.volume.toLocaleString()} people who reached{" "}
                {prevStage.stageName} make it to {worst.stageName}. Your target
                is{" "}
                <span className="font-bold text-foreground">
                  {worst.targetRate}%
                </span>
                . Hitting it would give you{" "}
                <span className="font-bold text-foreground">
                  {atTarget.toLocaleString()}
                </span>{" "}
                instead of {worst.volume.toLocaleString()} — that's{" "}
                <span className="font-bold text-emerald-400">
                  {extra.toLocaleString()} more {unit}
                </span>{" "}
                from the same traffic.
              </>
            ) : (
              <>This is the step where your funnel loses the most people.</>
            )}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase border ${STATUS_PILL[worst.status]}`}
            >
              {STATUS_LABEL[worst.status]}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold border bg-primary/10 text-primary border-primary/30">
              Fix this first
            </span>
            <Button
              onClick={onSeeFixPlan}
              className="gap-1.5 font-bold ml-auto"
            >
              See my fix plan
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-5 sm:p-6 shadow-lg">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
              No critical bottleneck
            </span>
          </div>
          <h2 className="text-2xl font-extrabold font-display text-foreground mt-1.5">
            Your funnel is healthy
          </h2>
          <p className="text-sm text-foreground/80 mt-2 leading-relaxed max-w-2xl">
            Every step is meeting or beating your targets. The next move is to
            increase volume while holding these conversion rates.
          </p>
        </div>
      )}

      {/* Score strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {(
          [
            [
              "Healthy",
              healthy,
              "text-emerald-400",
              "border-emerald-500/30 bg-emerald-500/5",
            ],
            [
              "Watch",
              watch,
              "text-amber-400",
              "border-amber-500/30 bg-amber-500/5",
            ],
            [
              "Bottleneck",
              bottleneck,
              "text-orange-400",
              "border-orange-500/30 bg-orange-500/5",
            ],
            [
              "Critical",
              critical,
              "text-rose-400",
              "border-rose-500/30 bg-rose-500/5",
            ],
          ] as const
        ).map(([label, count, textTone, card]) => (
          <div key={label} className={`p-4 rounded-2xl border ${card}`}>
            <div className={`text-[11px] font-extrabold uppercase ${textTone}`}>
              {label}
            </div>
            <div className="text-2xl font-black text-foreground mt-1">
              {count}
            </div>
            <div className="text-[11px] text-muted-foreground">steps</div>
          </div>
        ))}
        <div className="p-4 rounded-2xl border border-border bg-card">
          <div className="text-[11px] font-extrabold uppercase text-muted-foreground">
            Overall
          </div>
          <div className="text-2xl font-black text-foreground mt-1">
            {overall}%
          </div>
          <div className="text-[11px] text-muted-foreground">click → close</div>
        </div>
      </div>

      {/* Top 3 fixes */}
      {fixes.length > 0 && (
        <div className="rounded-2xl border border-primary/30 bg-card p-5 sm:p-6 shadow-lg">
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="w-4 h-4 text-primary" />
            <h3 className="text-base font-extrabold font-display text-foreground">
              Fix these first
            </h3>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            Ranked by how many people (and dollars) you're losing at each step.
          </p>
          <ol className="space-y-2.5">
            {fixes.map((s, i) => (
              <li
                key={s.id}
                className="flex items-start gap-3 p-3 rounded-xl border border-border bg-background/40"
              >
                <div className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/15 border border-primary/30 text-sm font-black text-primary">
                  {i + 1}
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
      )}
    </div>
  );
};
