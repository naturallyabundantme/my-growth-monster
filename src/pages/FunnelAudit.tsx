import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Filter,
  Download,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  TrendingUp,
  Target,
  ListOrdered,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { trackRoadmapMilestone } from "@/lib/tracking";
import {
  FunnelStage,
  FunnelStageStatus,
  FunnelBenchmarks,
  DEFAULT_BENCHMARKS,
  buildInitialStages,
  DEFAULT_METRIC_VALUES,
} from "@/components/funnelaudit/types";
import { FunnelAuditTable } from "@/components/funnelaudit/FunnelAuditTable";
import {
  buildFunnelCsv,
  recomputeStages,
} from "@/components/funnelaudit/funnelCsv";
import { FunnelCsvUpload } from "@/components/funnelaudit/FunnelCsvUpload";
import { FunnelMetricsPanel } from "@/components/funnelaudit/FunnelMetricsPanel";
import { RoiPanel } from "@/components/funnelaudit/RoiPanel";
import { FunnelMetricsGuide } from "@/components/funnelaudit/FunnelMetricsGuide";
import { DEFAULT_LEVER_TARGETS } from "@/components/funnelaudit/roi";
import { TrafficSource } from "@/components/funnelaudit/types";
import { SEOHead } from "@/components/SEOHead";

export const FunnelAudit: React.FC = () => {
  const [benchmarks, setBenchmarks] = useState<FunnelBenchmarks>(() => {
    try {
      const saved = localStorage.getItem("gm_funnel_benchmarks");
      return saved ? JSON.parse(saved) : DEFAULT_BENCHMARKS;
    } catch {
      return DEFAULT_BENCHMARKS;
    }
  });

  const [stages, setStages] = useState<FunnelStage[]>(() => {
    try {
      const saved = localStorage.getItem("gm_funnel_stages_v2");
      if (saved) {
        const parsed: FunnelStage[] = JSON.parse(saved);
        // Ensure all 8 expected stages are present; otherwise rebuild
        const expected = [
          "Ad Clicks",
          "Landing Page Views",
          "Leads / Opt-ins",
          "VSL Watchers",
          "Calendar Page Views",
          "Booked Calls",
          "Showed Calls",
          "Closed Deals",
        ];
        const hasAll = expected.every((name) =>
          parsed.some((s) => s.stageName === name),
        );
        if (hasAll) return parsed;
      }
      return buildInitialStages(DEFAULT_BENCHMARKS);
    } catch {
      return buildInitialStages(DEFAULT_BENCHMARKS);
    }
  });

  const [filterStatus, setFilterStatus] = useState<string>("ALL");

  const [metricValues, setMetricValues] = useState<Record<number, string>>(
    () => {
      try {
        const saved = localStorage.getItem("gm_funnel_metrics_v2");
        return saved ? JSON.parse(saved) : { ...DEFAULT_METRIC_VALUES };
      } catch {
        return { ...DEFAULT_METRIC_VALUES };
      }
    },
  );

  const [leverTargets, setLeverTargets] = useState<Record<number, number>>(
    () => {
      try {
        const saved = localStorage.getItem("gm_funnel_lever_targets");
        return saved
          ? { ...DEFAULT_LEVER_TARGETS, ...JSON.parse(saved) }
          : DEFAULT_LEVER_TARGETS;
      } catch {
        return DEFAULT_LEVER_TARGETS;
      }
    },
  );

  const [trafficSource, setTrafficSource] = useState<TrafficSource>(() => {
    try {
      const saved = localStorage.getItem("gm_funnel_traffic_source");
      return (saved as TrafficSource) || "ads";
    } catch {
      return "ads";
    }
  });

  React.useEffect(() => {
    try {
      localStorage.setItem("gm_funnel_benchmarks", JSON.stringify(benchmarks));
      localStorage.setItem("gm_funnel_stages_v2", JSON.stringify(stages));
      localStorage.setItem(
        "gm_funnel_metrics_v2",
        JSON.stringify(metricValues),
      );
      localStorage.setItem(
        "gm_funnel_lever_targets",
        JSON.stringify(leverTargets),
      );
      localStorage.setItem("gm_funnel_traffic_source", trafficSource);
    } catch {}
  }, [benchmarks, stages, metricValues, leverTargets, trafficSource]);

  const stats = useMemo(() => {
    const total = stages.length;
    const healthy = stages.filter((s) => s.status === "HEALTHY").length;
    const watch = stages.filter((s) => s.status === "WATCH").length;
    const bottleneck = stages.filter((s) => s.status === "BOTTLENECK").length;
    const critical = stages.filter((s) => s.status === "CRITICAL").length;
    const topStage = stages[0];
    const bottomStage = stages[stages.length - 1];
    const overallConv =
      topStage && bottomStage && topStage.volume > 0
        ? (bottomStage.volume / topStage.volume) * 100
        : 0;
    return {
      total,
      healthy,
      watch,
      bottleneck,
      critical,
      overallConv: Math.round(overallConv * 10) / 10,
    };
  }, [stages]);

  const filteredStages = useMemo(() => {
    if (filterStatus === "ALL") return stages;
    return stages.filter((s) => s.status === filterStatus);
  }, [stages, filterStatus]);

  // Prioritised next steps — sorted by priority number
  const prioritisedSteps = useMemo(
    () => [...stages].sort((a, b) => a.priority - b.priority),
    [stages],
  );

  const handleAddStage = () => {
    const newStage: FunnelStage = {
      id: `stage-${Date.now()}`,
      stageName: `New Stage #${stages.length + 1}`,
      volume: 0,
      conversionRate: 0,
      targetRate: 50,
      status: "WATCH",
      priority: stages.length + 1,
      nextStep: "Define this stage and set a target conversion rate.",
      notes: "",
    };
    const updated = recomputeStages([...stages, newStage]);
    setStages(updated);
    toast.success("Added new funnel stage!");
  };

  const handleUpdateStage = (id: string, updates: Partial<FunnelStage>) => {
    setStages((prev) => {
      const next = prev.map((s) => (s.id === id ? { ...s, ...updates } : s));
      return recomputeStages(next);
    });
  };

  const handleDeleteStage = (id: string) => {
    setStages((prev) => recomputeStages(prev.filter((s) => s.id !== id)));
    toast.info("Stage removed from audit.");
  };

  const handleResetDefaults = () => {
    if (confirm("Reset funnel audit back to original example data?")) {
      setStages(buildInitialStages(benchmarks));
      setBenchmarks(DEFAULT_BENCHMARKS);
      try {
        localStorage.removeItem("gm_funnel_stages_v2");
        localStorage.removeItem("gm_funnel_metrics_v2");
      } catch {}
      toast.success("Reset to default template data.");
    }
  };

  const handleImportCsv = (imported: FunnelStage[]) => {
    setStages(imported);
    setFilterStatus("ALL");
    toast.success(
      `Imported ${imported.length} funnel stages — auto-classified and prioritised.`,
    );
    trackRoadmapMilestone("funnel_audit_csv_imported", {
      stages: imported.length,
    });
  };

  const handleMetricsImport = (imported: Record<number, string>) => {
    setMetricValues(imported);
    toast.success(
      `Imported ${Object.keys(imported).length} metric values — benchmarks + data updated.`,
    );
  };

  const handleTargetsImport = (imported: Record<number, number>) => {
    if (Object.keys(imported).length > 0) {
      setLeverTargets((prev) => ({ ...prev, ...imported }));
    }
  };

  // When the CSV upload returns both values + targets, route them accordingly.
  const handleMetricsAndTargetsImport = (
    imported: Record<number, string>,
    targets?: Record<number, number>,
  ) => {
    setMetricValues(imported);
    if (targets) handleTargetsImport(targets);
    toast.success(
      `Imported ${Object.keys(imported).length} metric values — benchmarks + data updated.`,
    );
  };

  const handleExportCsv = () => {
    const csvContent = buildFunnelCsv(stages);
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `funnel-performance-audit-${new Date().toISOString().slice(0, 10)}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    trackRoadmapMilestone("funnel_audit_completed");
    toast.success("Funnel audit CSV exported successfully!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SEOHead
        title="Sales Funnel Performance Audit | Growth Monster"
        description="Track every stage of your funnel from ad clicks to closed deals. Spot the exact bottleneck, get a prioritised next-step action plan, and fix the leak costing you the most revenue."
        canonical="/funnel-audit"
        noIndex
        ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
      />
      {/* Top Header */}
      <header className="border-b border-border/40 bg-card/60 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            to="/funnel-audit-optin"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Opt-in Page</span>
          </Link>

          <div className="flex items-center gap-2">
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png"
              alt="Growth Monster Logo"
              className="w-8 h-8 rounded-full border border-primary/40 shadow-sm"
            />
            <span className="font-extrabold text-lg tracking-tight font-display">
              Funnel<span className="text-primary">Audit</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCsv}
              className="gap-1.5 text-xs font-bold border-primary/30 hover:bg-primary/10"
            >
              <Download className="w-3.5 h-3.5 text-primary" />
              <span className="hidden sm:inline">Export CSV</span>
            </Button>
            <Button
              size="sm"
              asChild
              className="bg-primary text-primary-foreground font-bold shadow-md shadow-primary/20"
            >
              <a href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu">
                Book Audit Call
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="border-b border-border bg-gradient-to-b from-card via-card/50 to-background py-8 sm:py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-3">
                <Filter className="w-3.5 h-3.5" />
                Funnel Tracking Performance Framework
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display tracking-tight text-foreground">
                Sales Funnel Performance Audit
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
                Track every stage of your funnel — from ad clicks to closed
                deals. Spot the exact bottleneck (even clicks going nowhere),
                get a prioritised next-step action plan, and fix the leak that's
                costing you the most revenue.
              </p>
            </div>

            {/* Target Benchmarks */}
            <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-lg shrink-0 md:w-80">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold font-mono uppercase text-primary">
                  Your Target Benchmarks
                </span>
                <span className="text-[10px] text-muted-foreground">
                  Editable
                </span>
              </div>
              <div className="space-y-2.5 text-xs">
                {(
                  [
                    ["LPV Rate", "targetLandingPageViewRate", "%"],
                    ["Opt-in Rate", "targetOptInRate", "%"],
                    ["VSL Watch Rate", "targetVslWatchRate", "%"],
                    ["VSL → Calendar", "targetCalendarViewRate", "%"],
                    ["Booking Completion", "targetBookingCompletionRate", "%"],
                    ["Show Rate", "targetShowRate", "%"],
                    ["Close Rate", "targetCloseRate", "%"],
                  ] as const
                ).map(([label, key, suffix]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-muted-foreground font-medium">
                      {label}:
                    </span>
                    <div className="flex items-center gap-1">
                      <Input
                        type="number"
                        value={benchmarks[key]}
                        onChange={(e) =>
                          setBenchmarks({
                            ...benchmarks,
                            [key]: Number(e.target.value) || 0,
                          })
                        }
                        className="w-20 h-7 text-xs font-bold text-right py-0 px-2 bg-background/80"
                      />
                      <span className="text-foreground/70">{suffix}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="space-y-6">
          <FunnelCsvUpload
            onImport={handleImportCsv}
            onMetricsImport={handleMetricsAndTargetsImport}
            benchmarks={benchmarks}
          />

          {/* Stat Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-emerald-400">
                  HEALTHY
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-black text-foreground mt-2">
                {stats.healthy}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Meeting/beating target
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-amber-500/30 bg-amber-500/5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-amber-400">
                  WATCH
                </span>
                <AlertTriangle className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-black text-foreground mt-2">
                {stats.watch}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Slightly below target
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-orange-500/30 bg-orange-500/5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-orange-400">
                  BOTTLENECK
                </span>
                <AlertOctagon className="w-4 h-4 text-orange-400" />
              </div>
              <div className="text-2xl font-black text-foreground mt-2">
                {stats.bottleneck}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Major leak — fix now
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-rose-500/30 bg-rose-500/5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-rose-400">
                  CRITICAL
                </span>
                <AlertOctagon className="w-4 h-4 text-rose-400" />
              </div>
              <div className="text-2xl font-black text-foreground mt-2">
                {stats.critical}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Rebuild this stage
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-border bg-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-muted-foreground">
                  OVERALL
                </span>
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
              <div className="text-2xl font-black text-foreground mt-2">
                {stats.overallConv}%
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Visit → Close
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-border bg-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-muted-foreground">
                  STAGES
                </span>
                <Target className="w-4 h-4 text-primary" />
              </div>
              <div className="text-2xl font-black text-foreground mt-2">
                {stats.total}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                In your funnel
              </div>
            </div>
          </div>

          {/* Prioritised Next Steps */}
          <div className="rounded-2xl border border-primary/30 bg-card p-5 sm:p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <ListOrdered className="w-5 h-5 text-primary" />
              <h2 className="text-base font-extrabold font-display text-foreground">
                Prioritised Next Steps — Fix Your Biggest Leak First
              </h2>
            </div>
            <ol className="space-y-3">
              {prioritisedSteps.map((s) => (
                <li
                  key={s.id}
                  className="flex items-start gap-3 p-3 rounded-xl border border-border bg-background/40"
                >
                  <div className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/15 border border-primary/30 text-sm font-black text-primary">
                    {s.priority}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-foreground">
                        {s.stageName}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${
                          s.status === "HEALTHY"
                            ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                            : s.status === "WATCH"
                              ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                              : s.status === "BOTTLENECK"
                                ? "bg-orange-500/20 text-orange-400 border-orange-500/40"
                                : "bg-rose-500/20 text-rose-400 border-rose-500/40"
                        }`}
                      >
                        {s.status}
                      </span>
                      <span className="text-[11px] text-muted-foreground font-mono">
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

          {/* ROI Priority Analysis */}
          <RoiPanel
            values={metricValues}
            targets={leverTargets}
            trafficSource={trafficSource}
          />

          {/* Full 26-Metric Tracking Panel */}
          <FunnelMetricsPanel
            values={metricValues}
            onValuesChange={setMetricValues}
            trafficSource={trafficSource}
            onTrafficSourceChange={setTrafficSource}
          />

          {/* Table Component */}
          <FunnelAuditTable
            stages={stages}
            filteredStages={filteredStages}
            filterStatus={filterStatus}
            onFilterChange={setFilterStatus}
            onAddStage={handleAddStage}
            onResetDefaults={handleResetDefaults}
            onUpdateStage={handleUpdateStage}
            onDeleteStage={handleDeleteStage}
          />

          {/* Comprehensive Funnel Metrics Guide */}
          <FunnelMetricsGuide />
        </div>
      </main>
    </div>
  );
};

export default FunnelAudit;
