import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  TrafficCone,
  Download,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { trackRoadmapMilestone } from "@/lib/tracking";
import {
  AdStatus,
  AdSetAuditItem,
  KpiBenchmarks,
  DEFAULT_KPIS,
  INITIAL_AD_SETS,
} from "@/components/adaudit/types";
import { AdAuditTable } from "@/components/adaudit/AdAuditTable";
import {
  recommendAdStatus,
  buildAuditCsv,
} from "@/components/adaudit/csvImport";
import { AdAuditCsvUpload } from "@/components/adaudit/AdAuditCsvUpload";
import { SEOHead } from "@/components/SEOHead";

export const AdAudit: React.FC = () => {
  const [kpis, setKpis] = useState<KpiBenchmarks>(() => {
    try {
      const saved = localStorage.getItem("gm_ad_audit_kpis");
      return saved ? JSON.parse(saved) : DEFAULT_KPIS;
    } catch {
      return DEFAULT_KPIS;
    }
  });

  const [adSets, setAdSets] = useState<AdSetAuditItem[]>(() => {
    try {
      const saved = localStorage.getItem("gm_ad_audit_items");
      return saved ? JSON.parse(saved) : INITIAL_AD_SETS;
    } catch {
      return INITIAL_AD_SETS;
    }
  });

  const [filterStatus, setFilterStatus] = useState<string>("ALL");

  React.useEffect(() => {
    try {
      localStorage.setItem("gm_ad_audit_kpis", JSON.stringify(kpis));
      localStorage.setItem("gm_ad_audit_items", JSON.stringify(adSets));
    } catch {}
  }, [kpis, adSets]);

  const stats = useMemo(() => {
    const total = adSets.length;
    const keep = adSets.filter((a) => a.status === "KEEP").length;
    const monitor = adSets.filter((a) => a.status === "MONITOR").length;
    const kill = adSets.filter((a) => a.status === "KILL").length;
    const create = adSets.filter(
      (a) => a.status === "CREATE" || a.status === "UPDATE",
    ).length;

    const totalSpend = adSets.reduce(
      (sum, a) => sum + (Number(a.spendYesterday) || 0),
      0,
    );
    const totalBudget = adSets.reduce(
      (sum, a) => sum + (Number(a.currentBudget) || 0),
      0,
    );
    const totalCalls = adSets.reduce(
      (sum, a) => sum + (Number(a.trackedCalls) || 0),
      0,
    );
    const totalLeads = adSets.reduce(
      (sum, a) => sum + (Number(a.fbLeads) || 0),
      0,
    );

    return {
      total,
      keep,
      monitor,
      kill,
      create,
      totalSpend,
      totalBudget,
      totalCalls,
      totalLeads,
    };
  }, [adSets]);

  const filteredAdSets = useMemo(() => {
    if (filterStatus === "ALL") return adSets;
    return adSets.filter((a) => a.status === filterStatus);
  }, [adSets, filterStatus]);

  const getRecommendation = (
    ad: AdSetAuditItem,
  ): { status: AdStatus; reason: string } => {
    const status = recommendAdStatus(ad, kpis);
    const reason =
      status === "KILL"
        ? "Cost per call is >50% above target with low volume."
        : status === "KEEP"
          ? "Beating all target KPIs (CPC, CPL, ROAS)."
          : "Mixed metrics — watch closely for 24-48 hours.";
    return { status, reason };
  };

  const handleAddAdSet = () => {
    const newItem: AdSetAuditItem = {
      id: `ad-${Date.now()}`,
      adSetName: `New Ad Set #${adSets.length + 1}`,
      campaignName: "TOF | Dynamic CBO",
      creativeHook: "",
      spendYesterday: 50,
      currentBudget: 50,
      cpcYesterday: 0,
      cplYesterday: 0,
      roasYesterday: 0,
      cpc3Day: 0,
      cpl3Day: 0,
      roas3Day: 0,
      cpc7Day: 0,
      cpl7Day: 0,
      roas7Day: 0,
      trackedCalls: 0,
      fbLeads: 0,
      status: "MONITOR",
      notes: "Newly added ad set for daily evaluation.",
      actionTaken: "",
    };
    setAdSets([newItem, ...adSets]);
    toast.success("Added new ad set to audit!");
  };

  const handleUpdateAdSet = (id: string, updates: Partial<AdSetAuditItem>) => {
    setAdSets((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    );
  };

  const handleDeleteAdSet = (id: string) => {
    setAdSets((prev) => prev.filter((a) => a.id !== id));
    toast.info("Ad set removed from audit.");
  };

  const handleResetDefaults = () => {
    if (confirm("Reset audit table back to original example data?")) {
      setAdSets(INITIAL_AD_SETS);
      setKpis(DEFAULT_KPIS);
      toast.success("Reset to default SOP template data.");
    }
  };

  const handleImportCsv = (items: AdSetAuditItem[]) => {
    setAdSets(items);
    setFilterStatus("ALL");
    toast.success(
      `Imported ${items.length} ad sets — auto-classified into Keep / Monitor / Kill by your target KPIs.`,
    );
    trackRoadmapMilestone("ad_audit_csv_imported", { adSets: items.length });
  };

  const handleExportCsv = () => {
    const csvContent = buildAuditCsv(adSets);
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `ad-traffic-light-audit-${new Date().toISOString().slice(0, 10)}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    trackRoadmapMilestone("ad_audit_completed");
    toast.success("Audit CSV exported successfully!");
  };

  const getMetricColor = (
    val: number,
    target: number,
    higherIsBetter = false,
  ) => {
    if (!val) return "text-muted-foreground";
    const good = higherIsBetter ? val >= target : val <= target;
    const bad = higherIsBetter ? val < target * 0.75 : val > target * 1.35;
    if (good) return "text-emerald-400 font-bold";
    if (bad) return "text-rose-400 font-bold";
    return "text-amber-400 font-medium";
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SEOHead
        title="Traffic Light Ad Audit — Create, Keep or Kill | Growth Monster"
        description="Centralise your Meta and call tracking metrics across Yesterday, 3-day, and 7-day windows. Make rapid, emotion-free budget decisions to protect your ROAS and scale winning angles."
        canonical="/ad-audit"
        noIndex
        ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
      />
      {/* Top Header */}
      <header className="border-b border-border/40 bg-card/60 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            to="/ad-audit-optin"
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
              Traffic<span className="text-primary">Light</span> Ad Audit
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
                <TrafficCone className="w-3.5 h-3.5" />
                Ad Creative Performance Framework
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display tracking-tight text-foreground">
                Traffic Light Indicator System: Create, Keep or Kill
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
                Centralise your Meta and call tracking metrics across Yesterday,
                3-day, and 7-day windows. Make rapid, emotion-free budget
                decisions to protect your ROAS and scale winning angles.
              </p>
            </div>

            {/* Quick KPI Target Benchmarks */}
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
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground font-medium">
                    Target Cost / Call:
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-foreground/70">$</span>
                    <Input
                      type="number"
                      value={kpis.targetCostPerCall}
                      onChange={(e) =>
                        setKpis({
                          ...kpis,
                          targetCostPerCall: Number(e.target.value) || 0,
                        })
                      }
                      className="w-20 h-7 text-xs font-bold text-right py-0 px-2 bg-background/80"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground font-medium">
                    Target Cost / Lead:
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-foreground/70">$</span>
                    <Input
                      type="number"
                      value={kpis.targetCostPerLead}
                      onChange={(e) =>
                        setKpis({
                          ...kpis,
                          targetCostPerLead: Number(e.target.value) || 0,
                        })
                      }
                      className="w-20 h-7 text-xs font-bold text-right py-0 px-2 bg-background/80"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground font-medium">
                    Target Min ROAS:
                  </span>
                  <div className="flex items-center gap-1">
                    <Input
                      type="number"
                      step="0.1"
                      value={kpis.targetRoas}
                      onChange={(e) =>
                        setKpis({
                          ...kpis,
                          targetRoas: Number(e.target.value) || 0,
                        })
                      }
                      className="w-20 h-7 text-xs font-bold text-right py-0 px-2 bg-background/80"
                    />
                    <span className="text-foreground/70">x</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="space-y-6">
          <AdAuditCsvUpload onImport={handleImportCsv} kpis={kpis} />

          {/* Stat Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
            <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-emerald-400">
                  KEEP (Scale)
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-black text-foreground mt-2">
                {stats.keep}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Meeting/beating KPIs
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-amber-500/30 bg-amber-500/5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-amber-400">
                  MONITOR (24h)
                </span>
                <AlertTriangle className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-black text-foreground mt-2">
                {stats.monitor}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Borderline / recent edit
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-rose-500/30 bg-rose-500/5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-rose-400">
                  KILL (Stop)
                </span>
                <XCircle className="w-4 h-4 text-rose-400" />
              </div>
              <div className="text-2xl font-black text-foreground mt-2">
                {stats.kill}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Bleeding spend &gt; 3d
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-cyan-400">
                  CREATE / UPDATE
                </span>
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-2xl font-black text-foreground mt-2">
                {stats.create}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Dupe wins / refresh
              </div>
            </div>

            <div className="col-span-2 sm:col-span-4 lg:col-span-1 p-4 rounded-2xl border border-border bg-card">
              <div className="text-xs font-extrabold uppercase text-muted-foreground">
                Amount Spent
              </div>
              <div className="text-2xl font-black text-foreground mt-2">
                ${stats.totalSpend.toLocaleString()}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Total Budget: ${stats.totalBudget.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Table Component */}
          <AdAuditTable
            adSets={adSets}
            filteredAdSets={filteredAdSets}
            filterStatus={filterStatus}
            kpis={kpis}
            onFilterChange={setFilterStatus}
            onAddAdSet={handleAddAdSet}
            onResetDefaults={handleResetDefaults}
            onUpdateAdSet={handleUpdateAdSet}
            onDeleteAdSet={handleDeleteAdSet}
            getRecommendation={getRecommendation}
            getMetricColor={getMetricColor}
          />
        </div>
      </main>
    </div>
  );
};

export default AdAudit;
