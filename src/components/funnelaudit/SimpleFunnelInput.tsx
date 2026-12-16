import React from "react";
import { ArrowRight, RotateCcw, Sparkles, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FunnelStage } from "./types";
import { STATUS_PILL } from "./FunnelVisual";

const FIELDS: { stage: string; label: string; hint: string }[] = [
  {
    stage: "Ad Clicks",
    label: "Ad clicks",
    hint: "Link clicks from your ads — Meta, Google, TikTok, etc.",
  },
  {
    stage: "Landing Page Views",
    label: "Landing page views",
    hint: "People whose browser actually loaded your page",
  },
  {
    stage: "Leads / Opt-ins",
    label: "Leads / opt-ins",
    hint: "Form fills, opt-ins or DMs — anyone who raised their hand",
  },
  {
    stage: "VSL Watchers",
    label: "Video watchers",
    hint: "Optional — people who watched your VSL or video",
  },
  {
    stage: "Calendar Page Views",
    label: "Calendar page views",
    hint: "People who reached your booking calendar",
  },
  {
    stage: "Booked Calls",
    label: "Booked calls",
    hint: "Calls actually scheduled on the calendar",
  },
  {
    stage: "Showed Calls",
    label: "Showed up",
    hint: "People who attended the call",
  },
  {
    stage: "Closed Deals",
    label: "Closed deals",
    hint: "New clients signed",
  },
];

interface SimpleFunnelInputProps {
  stages: FunnelStage[];
  onVolumeChange: (stageName: string, volume: number) => void;
  onUseExample: () => void;
  onClear: () => void;
  onContinue: () => void;
  onUploadClick: () => void;
}

export const SimpleFunnelInput: React.FC<SimpleFunnelInputProps> = ({
  stages,
  onVolumeChange,
  onUseExample,
  onClear,
  onContinue,
  onUploadClick,
}) => {
  const filled = FIELDS.filter(
    (f) => (stages.find((s) => s.stageName === f.stage)?.volume ?? 0) > 0,
  ).length;
  const pct = Math.round((filled / FIELDS.length) * 100);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-lg">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold font-display text-foreground">
            Step 1 — Enter your funnel numbers
          </h2>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed max-w-xl">
            Fill in what you know from the last 30 days. Leave anything blank —
            we'll still find your bottleneck.
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold text-foreground">
            {filled} of {FIELDS.length} filled
          </div>
          <div className="mt-1.5 h-1.5 w-32 rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-2.5">
        {FIELDS.map((f, i) => {
          const idx = stages.findIndex((s) => s.stageName === f.stage);
          if (idx === -1) return null;
          const stage = stages[idx];
          const prev = idx > 0 ? stages[idx - 1] : null;
          const conv =
            prev && prev.volume > 0
              ? Math.round((stage.volume / prev.volume) * 1000) / 10
              : null;

          return (
            <div
              key={f.stage}
              className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-xl border border-border bg-background/40 hover:border-primary/30 transition-colors"
            >
              <div className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 border border-primary/25 text-xs font-black text-primary">
                {i + 1}
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-foreground">
                  {f.label}
                </div>
                <div className="text-[11px] text-muted-foreground leading-relaxed">
                  {f.hint}
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <Input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={stage.volume > 0 ? stage.volume : ""}
                  placeholder="0"
                  onChange={(e) =>
                    onVolumeChange(f.stage, Number(e.target.value) || 0)
                  }
                  className="w-28 h-9 text-right font-mono text-sm font-bold bg-background border-border focus:border-primary"
                />
                <div className="w-[104px] shrink-0 text-right">
                  {conv !== null ? (
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${STATUS_PILL[stage.status]}`}
                    >
                      {conv}% vs {stage.targetRate}%
                    </span>
                  ) : (
                    <span className="text-[10px] text-muted-foreground">
                      start of funnel
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button
          onClick={onContinue}
          disabled={filled === 0}
          className="gap-1.5 font-bold"
        >
          See my results
          <ArrowRight className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          onClick={onUseExample}
          className="gap-1.5 text-xs font-bold"
        >
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          Use example numbers
        </Button>
        <Button
          variant="ghost"
          onClick={onClear}
          className="gap-1.5 text-xs font-bold text-muted-foreground"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear all
        </Button>
        <Button
          variant="ghost"
          onClick={onUploadClick}
          className="gap-1.5 text-xs font-bold text-muted-foreground ml-auto"
        >
          <UploadCloud className="w-3.5 h-3.5" />I have a spreadsheet
        </Button>
      </div>
    </div>
  );
};
