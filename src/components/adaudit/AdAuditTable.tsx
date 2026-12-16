import React from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdStatus, AdSetAuditItem, KpiBenchmarks } from "./types";

interface AdAuditTableProps {
  adSets: AdSetAuditItem[];
  filteredAdSets: AdSetAuditItem[];
  filterStatus: string;
  kpis: KpiBenchmarks;
  onFilterChange: (status: string) => void;
  onAddAdSet: () => void;
  onResetDefaults: () => void;
  onUpdateAdSet: (id: string, updates: Partial<AdSetAuditItem>) => void;
  onDeleteAdSet: (id: string) => void;
  getRecommendation: (ad: AdSetAuditItem) => {
    status: AdStatus;
    reason: string;
  };
  getMetricColor: (
    val: number,
    target: number,
    higherIsBetter?: boolean,
  ) => string;
}

export const AdAuditTable: React.FC<AdAuditTableProps> = ({
  filteredAdSets,
  filterStatus,
  kpis,
  onFilterChange,
  onAddAdSet,
  onResetDefaults,
  onUpdateAdSet,
  onDeleteAdSet,
  getRecommendation,
  getMetricColor,
}) => {
  return (
    <div className="space-y-6">
      {/* Filter and Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl border border-border bg-card">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground mr-1">
            Filter by Decision:
          </span>
          {(
            ["ALL", "KEEP", "MONITOR", "KILL", "CREATE", "UPDATE"] as const
          ).map((st) => (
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
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={onAddAdSet}
            className="gap-1.5 text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Ad Set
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

      {/* Main Interactive Table */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[1100px]">
            <thead>
              <tr className="border-b border-border bg-secondary/60 text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 w-72">Ad Set / Creative Angle</th>
                <th className="py-3.5 px-3 w-32">Status Decision</th>
                <th className="py-3.5 px-3 text-center bg-card/40">
                  Yesterday
                </th>
                <th className="py-3.5 px-3 text-center">3-Day Window</th>
                <th className="py-3.5 px-3 text-center bg-card/40">
                  7-Day Window
                </th>
                <th className="py-3.5 px-3 text-center">Tracked Calls</th>
                <th className="py-3.5 px-4 w-72">
                  Action &amp; Decision Notes
                </th>
                <th className="py-3.5 px-3 text-center w-12"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredAdSets.map((ad) => {
                const rec = getRecommendation(ad);
                return (
                  <tr
                    key={ad.id}
                    className="hover:bg-muted/30 transition-colors group"
                  >
                    {/* Ad Set Details */}
                    <td className="py-3.5 px-4 align-top">
                      <Input
                        value={ad.adSetName}
                        onChange={(e) =>
                          onUpdateAdSet(ad.id, { adSetName: e.target.value })
                        }
                        className="font-bold text-xs h-7 bg-background/50 border-transparent hover:border-border focus:border-primary px-1.5"
                      />
                      <div className="flex items-center gap-2 mt-1 px-1.5">
                        <span className="text-[10px] text-muted-foreground truncate">
                          {ad.campaignName}
                        </span>
                        <span className="text-border">·</span>
                        <span className="text-[10px] text-primary/80 font-mono">
                          Budget: ${ad.currentBudget}/d
                        </span>
                      </div>
                      <Input
                        placeholder="Creative hook or angle description..."
                        value={ad.creativeHook}
                        onChange={(e) =>
                          onUpdateAdSet(ad.id, { creativeHook: e.target.value })
                        }
                        className="text-[11px] text-muted-foreground h-6 bg-transparent border-transparent hover:border-border focus:border-primary px-1.5 mt-1"
                      />
                    </td>

                    {/* Decision Selector */}
                    <td className="py-3.5 px-3 align-top">
                      <select
                        value={ad.status}
                        onChange={(e) =>
                          onUpdateAdSet(ad.id, {
                            status: e.target.value as AdStatus,
                          })
                        }
                        className={`w-full h-8 px-2 rounded-lg font-extrabold text-xs cursor-pointer border ${
                          ad.status === "KEEP"
                            ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                            : ad.status === "MONITOR"
                              ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                              : ad.status === "KILL"
                                ? "bg-rose-500/20 text-rose-400 border-rose-500/40"
                                : "bg-cyan-500/20 text-cyan-400 border-cyan-500/40"
                        }`}
                      >
                        <option value="KEEP">🟢 KEEP</option>
                        <option value="MONITOR">🟡 MONITOR</option>
                        <option value="KILL">🔴 KILL</option>
                        <option value="CREATE">🔵 CREATE</option>
                        <option value="UPDATE">🟣 UPDATE</option>
                      </select>

                      <div className="mt-1.5 px-1 text-[10px] text-muted-foreground/80 flex items-center gap-1">
                        <span>Rec:</span>
                        <span className="font-bold text-foreground">
                          {rec.status}
                        </span>
                      </div>
                    </td>

                    {/* Yesterday Window */}
                    <td className="py-3.5 px-3 align-top bg-card/20">
                      <div className="space-y-1 font-mono text-[11px]">
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">
                            CPC:
                          </span>
                          <span
                            className={getMetricColor(
                              ad.cpcYesterday,
                              kpis.targetCostPerCall,
                            )}
                          >
                            ${ad.cpcYesterday}
                          </span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">
                            CPL:
                          </span>
                          <span
                            className={getMetricColor(
                              ad.cplYesterday,
                              kpis.targetCostPerLead,
                            )}
                          >
                            ${ad.cplYesterday}
                          </span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">
                            ROAS:
                          </span>
                          <span
                            className={getMetricColor(
                              ad.roasYesterday,
                              kpis.targetRoas,
                              true,
                            )}
                          >
                            {ad.roasYesterday}x
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* 3-Day Window */}
                    <td className="py-3.5 px-3 align-top">
                      <div className="space-y-1 font-mono text-[11px]">
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">
                            CPC:
                          </span>
                          <span
                            className={getMetricColor(
                              ad.cpc3Day,
                              kpis.targetCostPerCall,
                            )}
                          >
                            ${ad.cpc3Day}
                          </span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">
                            CPL:
                          </span>
                          <span
                            className={getMetricColor(
                              ad.cpl3Day,
                              kpis.targetCostPerLead,
                            )}
                          >
                            ${ad.cpl3Day}
                          </span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">
                            ROAS:
                          </span>
                          <span
                            className={getMetricColor(
                              ad.roas3Day,
                              kpis.targetRoas,
                              true,
                            )}
                          >
                            {ad.roas3Day}x
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* 7-Day Window */}
                    <td className="py-3.5 px-3 align-top bg-card/20">
                      <div className="space-y-1 font-mono text-[11px]">
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">
                            CPC:
                          </span>
                          <span
                            className={getMetricColor(
                              ad.cpc7Day,
                              kpis.targetCostPerCall,
                            )}
                          >
                            ${ad.cpc7Day}
                          </span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">
                            CPL:
                          </span>
                          <span
                            className={getMetricColor(
                              ad.cpl7Day,
                              kpis.targetCostPerLead,
                            )}
                          >
                            ${ad.cpl7Day}
                          </span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">
                            ROAS:
                          </span>
                          <span
                            className={getMetricColor(
                              ad.roas7Day,
                              kpis.targetRoas,
                              true,
                            )}
                          >
                            {ad.roas7Day}x
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Tracking Verification */}
                    <td className="py-3.5 px-3 align-top">
                      <div className="space-y-1 font-mono text-[11px]">
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">
                            Tracked:
                          </span>
                          <span className="font-bold text-foreground">
                            {ad.trackedCalls} calls
                          </span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] text-muted-foreground">
                            FB Leads:
                          </span>
                          <span className="text-muted-foreground">
                            {ad.fbLeads} leads
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Actions & Notes */}
                    <td className="py-3.5 px-4 align-top">
                      <Input
                        placeholder="Action taken (e.g., Scaled budget +15%)..."
                        value={ad.actionTaken}
                        onChange={(e) =>
                          onUpdateAdSet(ad.id, {
                            actionTaken: e.target.value,
                          })
                        }
                        className="text-xs h-7 bg-background/50 border-transparent hover:border-border focus:border-primary px-1.5 font-semibold text-primary"
                      />
                      <textarea
                        rows={2}
                        placeholder="Reasoning, context, or what you're watching for..."
                        value={ad.notes}
                        onChange={(e) =>
                          onUpdateAdSet(ad.id, {
                            notes: e.target.value,
                          })
                        }
                        className="w-full text-[11px] text-muted-foreground bg-transparent border border-transparent hover:border-border focus:border-primary rounded p-1.5 mt-1 focus:outline-none resize-none"
                      />
                    </td>

                    {/* Delete Row */}
                    <td className="py-3.5 px-3 align-top text-center">
                      <button
                        type="button"
                        onClick={() => onDeleteAdSet(ad.id)}
                        className="text-muted-foreground/50 hover:text-rose-400 p-1 rounded transition-colors cursor-pointer"
                        title="Delete row"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
