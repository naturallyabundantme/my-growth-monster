import React from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FunnelStage, FunnelStageStatus } from "./types";

interface FunnelAuditTableProps {
  stages: FunnelStage[];
  filteredStages: FunnelStage[];
  filterStatus: string;
  onFilterChange: (status: string) => void;
  onAddStage: () => void;
  onResetDefaults: () => void;
  onUpdateStage: (id: string, updates: Partial<FunnelStage>) => void;
  onDeleteStage: (id: string) => void;
}

const STATUS_STYLES: Record<FunnelStageStatus, string> = {
  HEALTHY: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
  WATCH: "bg-amber-500/20 text-amber-400 border-amber-500/40",
  BOTTLENECK: "bg-orange-500/20 text-orange-400 border-orange-500/40",
  CRITICAL: "bg-rose-500/20 text-rose-400 border-rose-500/40",
};

const STATUS_DOT: Record<FunnelStageStatus, string> = {
  HEALTHY: "bg-emerald-500",
  WATCH: "bg-amber-500",
  BOTTLENECK: "bg-orange-500",
  CRITICAL: "bg-rose-500",
};

const STATUS_HEX: Record<FunnelStageStatus, string> = {
  HEALTHY: "#10b981",
  WATCH: "#f59e0b",
  BOTTLENECK: "#f97316",
  CRITICAL: "#f43f5e",
};

export const FunnelAuditTable: React.FC<FunnelAuditTableProps> = ({
  stages,
  filteredStages,
  filterStatus,
  onFilterChange,
  onAddStage,
  onResetDefaults,
  onUpdateStage,
  onDeleteStage,
}) => {
  const maxVolume = Math.max(...stages.map((s) => s.volume), 1);

  return (
    <div className="space-y-6">
      {/* Filter and Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl border border-border bg-card">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground mr-1">
            Filter by Status:
          </span>
          {(["ALL", "HEALTHY", "WATCH", "BOTTLENECK", "CRITICAL"] as const).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => onFilterChange(st)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  filterStatus === st
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
                }`}
              >
                {st}
              </button>
            ),
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={onAddStage}
            className="gap-1.5 text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Stage
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={onResetDefaults}
            className="gap-1 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
            title="Reset to template defaults"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </Button>
        </div>
      </div>

      {/* Funnel Visualization — true funnel shape */}
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-lg">
        <div className="text-xs font-extrabold uppercase text-muted-foreground mb-5">
          Funnel Visualisation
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
                >
                  <div
                    className="absolute inset-0 transition-all"
                    style={{
                      clipPath: clip,
                      backgroundColor: STATUS_HEX[s.status],
                    }}
                  />
                  {/* inner label */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                      {s.volume.toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stage legend / labels */}
          <div className="space-y-1.5 lg:min-w-[260px] w-full">
            {stages.map((s, i) => (
              <div
                key={s.id}
                className="flex items-center gap-2.5 p-2 rounded-lg border border-border/60 bg-background/40"
              >
                <span
                  className="w-3 h-3 rounded-sm shrink-0"
                  style={{ backgroundColor: STATUS_HEX[s.status] }}
                />
                <span className="text-xs font-bold text-foreground flex-1 truncate">
                  {s.stageName}
                </span>
                <span className="text-xs font-mono font-bold text-foreground">
                  {s.volume.toLocaleString()}
                </span>
                {i > 0 && (
                  <span className="text-[11px] font-mono text-muted-foreground w-14 text-right">
                    {s.conversionRate > 0 ? `${s.conversionRate}%` : "—"}
                  </span>
                )}
                {i === 0 && <span className="w-14" />}
              </div>
            ))}
            <div className="text-[10px] text-muted-foreground pt-1 pl-1">
              % shown is conversion from the previous stage.
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Table */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[1000px]">
            <thead>
              <tr className="border-b border-border bg-secondary/60 text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 w-56">Funnel Stage</th>
                <th className="py-3.5 px-3 w-28 text-center">Volume</th>
                <th className="py-3.5 px-3 text-center">Conv. Rate</th>
                <th className="py-3.5 px-3 text-center">Target</th>
                <th className="py-3.5 px-3 w-32 text-center">Status</th>
                <th className="py-3.5 px-3 w-16 text-center">Priority</th>
                <th className="py-3.5 px-4 w-72">
                  Next Step / Priority Action
                </th>
                <th className="py-3.5 px-3 text-center w-12"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredStages.map((s) => (
                <tr
                  key={s.id}
                  className="hover:bg-muted/30 transition-colors group"
                >
                  {/* Stage Name */}
                  <td className="py-3.5 px-4 align-top">
                    <Input
                      value={s.stageName}
                      onChange={(e) =>
                        onUpdateStage(s.id, { stageName: e.target.value })
                      }
                      className="font-bold text-xs h-7 bg-background/50 border-transparent hover:border-border focus:border-primary px-1.5"
                    />
                    <textarea
                      rows={1}
                      placeholder="Notes..."
                      value={s.notes}
                      onChange={(e) =>
                        onUpdateStage(s.id, { notes: e.target.value })
                      }
                      className="w-full text-[11px] text-muted-foreground bg-transparent border border-transparent hover:border-border focus:border-primary rounded p-1.5 mt-1 focus:outline-none resize-none"
                    />
                  </td>

                  {/* Volume */}
                  <td className="py-3.5 px-3 align-top text-center">
                    <Input
                      type="number"
                      value={s.volume}
                      onChange={(e) =>
                        onUpdateStage(s.id, {
                          volume: Number(e.target.value) || 0,
                        })
                      }
                      className="font-mono text-xs h-7 w-24 text-center bg-background/50 border-transparent hover:border-border focus:border-primary px-1.5"
                    />
                  </td>

                  {/* Conversion Rate */}
                  <td className="py-3.5 px-3 align-top text-center">
                    <span className="font-mono text-sm font-bold text-foreground">
                      {s.conversionRate > 0 ? `${s.conversionRate}%` : "—"}
                    </span>
                  </td>

                  {/* Target */}
                  <td className="py-3.5 px-3 align-top text-center">
                    <Input
                      type="number"
                      value={s.targetRate}
                      onChange={(e) =>
                        onUpdateStage(s.id, {
                          targetRate: Number(e.target.value) || 0,
                        })
                      }
                      className="font-mono text-xs h-7 w-16 text-center bg-background/50 border-transparent hover:border-border focus:border-primary px-1.5"
                    />
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-3 align-top text-center">
                    <select
                      value={s.status}
                      onChange={(e) =>
                        onUpdateStage(s.id, {
                          status: e.target.value as FunnelStageStatus,
                        })
                      }
                      className={`w-full h-8 px-2 rounded-lg font-extrabold text-xs cursor-pointer border ${STATUS_STYLES[s.status]}`}
                    >
                      <option value="HEALTHY">🟢 HEALTHY</option>
                      <option value="WATCH">🟡 WATCH</option>
                      <option value="BOTTLENECK">🟠 BOTTLENECK</option>
                      <option value="CRITICAL">🔴 CRITICAL</option>
                    </select>
                  </td>

                  {/* Priority */}
                  <td className="py-3.5 px-3 align-top text-center">
                    <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 border border-primary/30 text-sm font-black text-primary">
                      {s.priority}
                    </div>
                  </td>

                  {/* Next Step */}
                  <td className="py-3.5 px-4 align-top">
                    <textarea
                      rows={2}
                      value={s.nextStep}
                      onChange={(e) =>
                        onUpdateStage(s.id, { nextStep: e.target.value })
                      }
                      className="w-full text-xs text-foreground bg-background/50 border border-border/60 hover:border-border focus:border-primary rounded p-2 focus:outline-none resize-none leading-relaxed"
                    />
                  </td>

                  {/* Delete */}
                  <td className="py-3.5 px-3 align-top text-center">
                    <button
                      type="button"
                      onClick={() => onDeleteStage(s.id)}
                      className="text-muted-foreground/50 hover:text-rose-400 p-1 rounded transition-colors cursor-pointer"
                      title="Delete row"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
