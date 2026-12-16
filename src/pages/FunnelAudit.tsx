import React, { useState, useMemo, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  UploadCloud,
  SlidersHorizontal,
  Target,
  TrendingUp,
  ListOrdered,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { trackRoadmapMilestone } from "@/lib/tracking";
import {
  FunnelStage,
  FunnelBenchmarks,
  DEFAULT_BENCHMARKS,
  buildInitialStages,
  DEFAULT_METRIC_VALUES,
  TrafficSource,
} from "@/components/funnelaudit/types";
import { FunnelAuditTable } from "@/components/funnelaudit/FunnelAuditTable";
import {
  buildFunnelCsv,
  recomputeStages,
} from "@/components/funnelaudit/funnelCsv";
import { FunnelCsvUpload } from "@/components/funnelaudit/FunnelCsvUpload";
import { FunnelMetricsPanel } from "@/components/funnelaudit/FunnelMetricsPanel";
import { RoiPanel } from "@/components/funnelaudit/RoiPanel";
import { DEFAULT_LEVER_TARGETS } from "@/components/funnelaudit/roi";
import { FunnelVisual } from "@/components/funnelaudit/FunnelVisual";
import { SimpleFunnelInput } from "@/components/funnelaudit/SimpleFunnelInput";
import {
  AuditVerdict,
  findWorstStage,
} from "@/components/funnelaudit/AuditVerdict";
import { PriorityList } from "@/components/funnelaudit/PriorityList";
import { BenchmarksCard } from "@/components/funnelaudit/BenchmarksCard";
import {
  blankMetrics,
  metricsFromStages,
  stagesFromMetrics,
} from "@/components/funnelaudit/bridge";
import { SEOHead } from "@/components/SEOHead";

const STEPS = [
  { label: "Your numbers", hint: "Enter 5–8 numbers" },
  { label: "Your results", hint: "Find the bottleneck" },
  { label: "Fix plan", hint: "What to do first" },
  { label: "Advanced", hint: "Full tracking sheet" },
];

const BOOKING_URL =
  "https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu";

export const FunnelAudit: React.FC = () => {
  const [step, setStep] = useState(0);
  const uploadRef = useRef<HTMLDivElement>(null);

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
        if (hasAll) return recomputeStages(parsed);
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

  // First load: if the tracking sheet is still holding the template numbers,
  // align it with the funnel numbers so both views agree.
  const syncedRef = useRef(false);
  useEffect(() => {
    if (syncedRef.current) return;
    syncedRef.current = true;
    const isTemplate =
      JSON.stringify(metricValues) === JSON.stringify(DEFAULT_METRIC_VALUES);
    if (isTemplate) setMetricValues((m) => metricsFromStages(stages, m));
  }, []);

  const filteredStages = useMemo(() => {
    if (filterStatus === "ALL") return stages;
    return stages.filter((s) => s.status === filterStatus);
  }, [stages, filterStatus]);

  const worstStage = useMemo(() => findWorstStage(stages), [stages]);

  const goTo = (index: number) => {
    setStep(Math.max(0, Math.min(STEPS.length - 1, index)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --- simple form ---------------------------------------------------------

  const handleVolumeChange = (stageName: string, volume: number) => {
    const next = recomputeStages(
      stages.map((s) => (s.stageName === stageName ? { ...s, volume } : s)),
    );
    setStages(next);
    setMetricValues((m) => metricsFromStages(next, m));
  };

  const handleUseExample = () => {
    const example = buildInitialStages(benchmarks);
    setStages(example);
    setMetricValues({ ...DEFAULT_METRIC_VALUES });
    toast.success("Loaded example numbers — swap them for yours any time.");
  };

  const handleClearAll = () => {
    const cleared = recomputeStages(stages.map((s) => ({ ...s, volume: 0 })));
    setStages(cleared);
    setMetricValues(blankMetrics());
    toast.info("Cleared — enter your own numbers.");
  };

  // --- advanced ------------------------------------------------------------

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
    setStages(recomputeStages([...stages, newStage]));
    toast.success("Added new funnel stage!");
  };

  const handleUpdateStage = (id: string, updates: Partial<FunnelStage>) => {
    const next = recomputeStages(
      stages.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    );
    setStages(next);
    setMetricValues((m) => metricsFromStages(next, m));
  };

  const handleDeleteStage = (id: string) => {
    setStages(recomputeStages(stages.filter((s) => s.id !== id)));
    toast.info("Stage removed from audit.");
  };

  const handleResetDefaults = () => {
    if (confirm("Reset funnel audit back to original example data?")) {
      setStages(buildInitialStages(benchmarks));
      setBenchmarks(DEFAULT_BENCHMARKS);
      setMetricValues({ ...DEFAULT_METRIC_VALUES });
      setFilterStatus("ALL");
      toast.success("Reset to default template data.");
    }
  };

  const handleImportCsv = (imported: FunnelStage[]) => {
    setStages(imported);
    setMetricValues((m) => metricsFromStages(imported, m));
    setFilterStatus("ALL");
    setStep(1);
    toast.success(
      `Imported ${imported.length} funnel stages — auto-classified and prioritised.`,
    );
    trackRoadmapMilestone("funnel_audit_csv_imported", {
      stages: imported.length,
    });
  };

  const handleMetricsAndTargetsImport = (
    imported: Record<number, string>,
    targets?: Record<number, number>,
  ) => {
    setMetricValues(imported);
    if (targets && Object.keys(targets).length > 0) {
      setLeverTargets((prev) => ({ ...prev, ...targets }));
    }
    setStages((prev) => recomputeStages(stagesFromMetrics(prev, imported)));
    toast.success(
      `Imported ${Object.keys(imported).length} metric values — benchmarks + data updated.`,
    );
  };

  const handleMetricsChange = (values: Record<number, string>) => {
    setMetricValues(values);
    setStages((prev) => recomputeStages(stagesFromMetrics(prev, values)));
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
        description="Enter a handful of funnel numbers and instantly see the exact step losing you the most leads — plus a prioritised fix plan ranked by revenue impact."
        canonical="/funnel-audit"
        noIndex
        ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
      />

      {/* Top Header */}
      <header className="border-b border-border/40 bg-card/60 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <Link
            to="/funnel-audit-optin"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors shrink-0"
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

          <div className="flex items-center gap-2 shrink-0">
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
              <a href={BOOKING_URL}>Book Audit Call</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-b from-card via-card/50 to-background py-7 sm:py-9">
        <div className="container mx-auto px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-3">
            <TrendingUp className="w-3.5 h-3.5" />
            Free in 2 minutes — no spreadsheet needed
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display tracking-tight text-foreground">
            Sales Funnel Performance Audit
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed max-w-2xl">
            Enter a few numbers from the last 30 days. We'll show you the exact
            step where your funnel leaks the most people, and what to fix first.
          </p>
        </div>
      </section>

      {/* Step nav */}
      <div className="sticky top-16 z-30 border-b border-border/40 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-2.5 flex items-center gap-1.5 overflow-x-auto">
          {STEPS.map((s, i) => {
            const active = step === i;
            const done = i < step;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => goTo(i)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : done
                      ? "text-primary hover:bg-primary/10"
                      : "text-muted-foreground hover:bg-muted/60"
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-black ${
                    active
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : done
                        ? "bg-primary/15 text-primary"
                        : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {i + 1}
                </span>
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6 sm:py-8">
        <div className="space-y-5">
          {/* STEP 1 — numbers */}
          {step === 0 && (
            <>
              <SimpleFunnelInput
                stages={stages}
                onVolumeChange={handleVolumeChange}
                onUseExample={handleUseExample}
                onClear={handleClearAll}
                onContinue={() => goTo(1)}
                onUploadClick={() =>
                  uploadRef.current?.scrollIntoView({ behavior: "smooth" })
                }
              />
              <div ref={uploadRef}>
                <FunnelCsvUpload
                  onImport={handleImportCsv}
                  onMetricsImport={handleMetricsAndTargetsImport}
                  benchmarks={benchmarks}
                />
              </div>
            </>
          )}

          {/* STEP 2 — results */}
          {step === 1 && (
            <>
              <AuditVerdict
                stages={stages}
                onSeeFixPlan={() => goTo(2)}
                onEnterNumbers={() => goTo(0)}
              />
              <FunnelVisual stages={stages} highlightId={worstStage?.id} />
            </>
          )}

          {/* STEP 3 — fix plan */}
          {step === 2 && (
            <>
              <RoiPanel
                values={metricValues}
                targets={leverTargets}
                trafficSource={trafficSource}
              />
              <PriorityList stages={stages} />
            </>
          )}

          {/* STEP 4 — advanced */}
          {step === 3 && (
            <>
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-lg">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-primary" />
                  <h2 className="text-base font-extrabold font-display text-foreground">
                    Advanced tools
                  </h2>
                </div>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Everything here is optional. Your numbers from step 1 already
                  flow into the tracking sheet below — edit either one and both
                  stay in sync.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => goTo(0)}
                    className="gap-1.5 text-xs font-bold"
                  >
                    <ListOrdered className="w-3.5 h-3.5" />
                    Back to my numbers
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      uploadRef.current?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="gap-1.5 text-xs font-bold"
                  >
                    <UploadCloud className="w-3.5 h-3.5" />
                    Upload a CSV
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="gap-1.5 text-xs font-bold"
                  >
                    <a href={BOOKING_URL}>
                      <Target className="w-3.5 h-3.5" />
                      Book Audit Call
                    </a>
                  </Button>
                </div>
              </div>

              <BenchmarksCard
                benchmarks={benchmarks}
                onChange={setBenchmarks}
              />

              <FunnelMetricsPanel
                values={metricValues}
                onValuesChange={handleMetricsChange}
                trafficSource={trafficSource}
                onTrafficSourceChange={setTrafficSource}
              />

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
            </>
          )}

          {/* Bottom nav */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <Button
              variant="outline"
              onClick={() => goTo(step - 1)}
              disabled={step === 0}
              className="gap-1.5 font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <span className="text-[11px] text-muted-foreground hidden sm:block">
              {STEPS[step].hint}
            </span>
            <Button
              onClick={() => goTo(step + 1)}
              disabled={step === STEPS.length - 1}
              className="gap-1.5 font-bold"
            >
              {step === STEPS.length - 1
                ? "Done"
                : `Next: ${STEPS[step + 1].label}`}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FunnelAudit;
