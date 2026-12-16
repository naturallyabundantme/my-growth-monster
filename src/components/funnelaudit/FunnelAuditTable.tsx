import React from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FunnelStage, FunnelStageStatus } from "./types";
import { FunnelVisual } from "./FunnelVisual";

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
  return (
    <div className="space-y-6">
      {/* Filter and Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl border border-border bg-card">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground mr-1">
            Show:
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
                {st === "ALL" ? "All steps" : st}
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

      <FunnelVisual stages={stages} />

      {/* Main Interactive Table */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-lg">
        <div className="px-4 py-3 border-b border-border bg-secondary/30">
          <h3 className="text-sm font-extrabold font-display text-foreground">
            Edit every step in detail
          </h3>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            Change a volume and the conversion rates, statuses and priorities
            recalculate instantly.
          </p>
        </div>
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
