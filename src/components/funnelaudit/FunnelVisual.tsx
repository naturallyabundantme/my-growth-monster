import React from "react";
import { FunnelStage, FunnelStageStatus } from "./types";

export const STATUS_HEX: Record<FunnelStageStatus, string> = {
  HEALTHY: "#10b981",
  WATCH: "#f59e0b",
  BOTTLENECK: "#f97316",
  CRITICAL: "#f43f5e",
};

export const STATUS_LABEL: Record<FunnelStageStatus, string> = {
  HEALTHY: "Healthy",
  WATCH: "Watch",
  BOTTLENECK: "Bottleneck",
  CRITICAL: "Critical",
};

export const STATUS_PILL: Record<FunnelStageStatus, string> = {
  HEALTHY: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  WATCH: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  BOTTLENECK: "bg-orange-500/15 text-orange-400 border-orange-500/30",
  CRITICAL: "bg-rose-500/15 text-rose-400 border-rose-500/30",
};

interface FunnelVisualProps {
  stages: FunnelStage[];
  highlightId?: string;
}

export const FunnelVisual: React.FC<FunnelVisualProps> = ({
  stages,
  highlightId,
}) => {
  const maxVolume = Math.max(...stages.map((s) => s.volume), 1);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
          Your funnel at a glance
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold text-muted-foreground">
          {(["HEALTHY", "WATCH", "BOTTLENECK", "CRITICAL"] as const).map(
            (st) => (
              <span key={st} className="flex items-center gap-1">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: STATUS_HEX[st] }}
                />
                {STATUS_LABEL[st]}
              </span>
            ),
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center">
        {/* Funnel shape */}
        <div className="flex flex-col items-center w-full max-w-[560px] mx-auto">
          {stages.map((s, i) => {
            const topW = Math.max(8, (s.volume / maxVolume) * 100);
            const nextVol = stages[i + 1]?.volume ?? s.volume * 0.45;
            const botW = Math.max(6, (nextVol / maxVolume) * 100);
            const clip = `polygon(${50 - topW / 2}% 0, ${50 + topW / 2}% 0, ${50 + botW / 2}% 100%, ${50 - botW / 2}% 100%)`;
            return (
              <div
                key={s.id}
                className="relative w-full"
                style={{ height: 52 }}
                title={`${s.stageName}: ${s.volume.toLocaleString()}`}
              >
                <div
                  className="absolute inset-0 transition-all"
                  style={{
                    clipPath: clip,
                    backgroundColor: STATUS_HEX[s.status],
                    opacity: highlightId === s.id ? 1 : 0.85,
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                    {s.volume.toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stage legend */}
        <div className="space-y-1.5 lg:min-w-[280px] w-full">
          {stages.map((s, i) => {
            const isHighlight = highlightId === s.id;
            return (
              <div
                key={s.id}
                className={`flex items-center gap-2.5 p-2 rounded-lg border ${
                  isHighlight
                    ? "border-rose-500/50 bg-rose-500/5"
                    : "border-border/60 bg-background/40"
                }`}
              >
                <span
                  className="w-3 h-3 rounded-sm shrink-0"
                  style={{ backgroundColor: STATUS_HEX[s.status] }}
                />
                <span className="text-xs font-bold text-foreground flex-1 truncate">
                  {s.stageName}
                </span>
                {isHighlight && (
                  <span className="text-[9px] font-extrabold uppercase tracking-wide text-rose-400">
                    biggest leak
                  </span>
                )}
                <span className="text-xs font-mono font-bold text-foreground">
                  {s.volume.toLocaleString()}
                </span>
                <span className="text-[11px] font-mono text-muted-foreground w-14 text-right">
                  {i > 0
                    ? s.conversionRate > 0
                      ? `${s.conversionRate}%`
                      : "—"
                    : "—"}
                </span>
              </div>
            );
          })}
          <div className="text-[10px] text-muted-foreground pt-1 pl-1">
            % shown is the conversion from the previous step.
          </div>
        </div>
      </div>
    </div>
  );
};
