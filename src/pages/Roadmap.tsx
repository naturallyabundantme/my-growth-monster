import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Download,
  ArrowRight,
  Compass,
  Target,
  Bookmark,
} from "lucide-react";
import { toast } from "sonner";
import { trackRoadmapMilestone } from "@/lib/tracking";
import { RoadmapDeliverablesSection } from "@/components/RoadmapDeliverablesSection";
import { RoadmapSessionGuide } from "@/components/RoadmapSessionGuide";
import { RoadmapReviewStep } from "@/components/RoadmapReviewStep";
import { RoadmapGoalsStep, GoalItem } from "@/components/RoadmapGoalsStep";
import { RoadmapExportSync } from "@/components/RoadmapExportSync";
import RoadmapCrmSubmit from "@/components/RoadmapCrmSubmit";
import { RoadmapNextSteps } from "@/components/RoadmapNextSteps";
import RoadmapSideNav from "@/components/RoadmapSideNav";
import { SEOHead } from "@/components/SEOHead";

interface WorkspaceState {
  strategyNotes: string;
  systemsNotes: string;
  teamNotes: string;
  goals: GoalItem[];
  sheetSyncUrl: string;
}

const DEFAULT_GOALS: GoalItem[] = [
  { id: 1, statement: "", owner: "", due: "Day 90", actions: [""], kpis: "" },
  { id: 2, statement: "", owner: "", due: "Day 90", actions: [""], kpis: "" },
  { id: 3, statement: "", owner: "", due: "Day 90", actions: [""], kpis: "" },
];

const STORAGE_KEY = "gm_roadmap_workspace_v2";

const encodeState = (state: WorkspaceState): string => {
  try {
    return btoa(encodeURIComponent(JSON.stringify(state)));
  } catch {
    return "";
  }
};

const decodeState = (hash: string): WorkspaceState | null => {
  try {
    const h = hash.replace(/^#/, "").trim();
    if (!h) return null;
    return JSON.parse(decodeURIComponent(atob(h))) as WorkspaceState;
  } catch {
    return null;
  }
};

const Roadmap = () => {
  const [activePillar, setActivePillar] = useState<
    "strategy" | "systems" | "team"
  >("strategy");
  const [strategyNotes, setStrategyNotes] = useState("");
  const [systemsNotes, setSystemsNotes] = useState("");
  const [teamNotes, setTeamNotes] = useState("");
  const [goals, setGoals] = useState<GoalItem[]>(DEFAULT_GOALS);
  const [sheetSyncUrl, setSheetSyncUrl] = useState("");
  const firedAll3Ref = useRef(false);

  useEffect(() => {
    try {
      // A bookmarked URL (state in the hash) takes priority over localStorage.
      const hashState = decodeState(window.location.hash);
      if (hashState) {
        setStrategyNotes(hashState.strategyNotes ?? "");
        setSystemsNotes(hashState.systemsNotes ?? "");
        setTeamNotes(hashState.teamNotes ?? "");
        if (hashState.goals && hashState.goals.length === 3)
          setGoals(hashState.goals);
        setSheetSyncUrl(hashState.sheetSyncUrl ?? "");
        return;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: WorkspaceState = JSON.parse(saved);
        if (parsed.strategyNotes !== undefined)
          setStrategyNotes(parsed.strategyNotes);
        if (parsed.systemsNotes !== undefined)
          setSystemsNotes(parsed.systemsNotes);
        if (parsed.teamNotes !== undefined) setTeamNotes(parsed.teamNotes);
        if (parsed.goals && parsed.goals.length === 3) setGoals(parsed.goals);
        if (parsed.sheetSyncUrl !== undefined)
          setSheetSyncUrl(parsed.sheetSyncUrl);
      }
    } catch {}
  }, []);

  const persistState = (partial?: Partial<WorkspaceState>) => {
    const payload: WorkspaceState = {
      strategyNotes: partial?.strategyNotes ?? strategyNotes,
      systemsNotes: partial?.systemsNotes ?? systemsNotes,
      teamNotes: partial?.teamNotes ?? teamNotes,
      goals: partial?.goals ?? goals,
      sheetSyncUrl: partial?.sheetSyncUrl ?? sheetSyncUrl,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  };

  const handleManualSave = () => {
    persistState();
    toast.success("Workspace locked in! Saved to your browser.");
    trackRoadmapMilestone("workspace_saved");
  };

  const handleReset = () => {
    if (
      confirm(
        "Reset all workshop inputs? This will clear your notes and 3 goals.",
      )
    ) {
      setStrategyNotes("");
      setSystemsNotes("");
      setTeamNotes("");
      setGoals(DEFAULT_GOALS);
      localStorage.removeItem(STORAGE_KEY);
      window.location.hash = "";
      toast.info("Workspace has been reset.");
    }
  };

  const handleSaveBookmark = () => {
    const encoded = encodeState({
      strategyNotes,
      systemsNotes,
      teamNotes,
      goals,
      sheetSyncUrl,
    });
    if (!encoded) {
      toast.error("Could not build a bookmark from the current state.");
      return;
    }
    window.location.hash = encoded;
    try {
      navigator.clipboard?.writeText(window.location.href);
      toast.success(
        "Bookmark saved! This URL now holds your exact state — copy it or press Ctrl/Cmd+D to bookmark and return any time.",
      );
    } catch {
      toast.success(
        "Bookmark saved to this URL — copy or bookmark it to return to this exact state.",
      );
    }
    trackRoadmapMilestone("bookmark_saved");
  };

  const pillarsReviewedCount = [
    strategyNotes.trim().length > 10,
    systemsNotes.trim().length > 10,
    teamNotes.trim().length > 10,
  ].filter(Boolean).length;

  const goalsDefinedCount = goals.filter(
    (g) => g.statement.trim().length > 5,
  ).length;

  // Fire the "all 3 goals defined" milestone exactly once per session.
  useEffect(() => {
    if (goalsDefinedCount === 3 && !firedAll3Ref.current) {
      firedAll3Ref.current = true;
      trackRoadmapMilestone("all_3_goals_defined");
    }
  }, [goalsDefinedCount]);

  const handleAcceleratorClick = () => {
    trackRoadmapMilestone("accelerator_cta_clicked");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <SEOHead
        title="Your 90-Day Growth Roadmap | Growth Monster"
        description="Build your 90-Day Growth Roadmap. Review your Strategy, Systems & Processes, and Team, then commit to your 3 main goals, the actions behind them, and the KPIs that prove they're working."
        canonical="/roadmap"
        ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
        schemaJson={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "90-Day Growth Roadmap Builder",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description:
            "Interactive 90-Day Growth Roadmap builder. Review your Strategy, Systems & Processes, and Team pillars, commit to 3 goals with actions and KPIs, then export or sync to your tracking sheets.",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
          provider: {
            "@type": "Organization",
            name: "Growth Monster",
            url: "https://growthmonster.org",
          },
        }}
      />
      {/* Floating side step navigation */}
      <RoadmapSideNav />
      {/* Top Banner */}
      <div className="bg-primary/15 border-b border-primary/30 px-4 py-2 text-center text-xs font-medium text-primary flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
        <span>
          <strong>Access Granted</strong> — Your 90-Day Growth Roadmap
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleSaveBookmark}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary text-secondary-foreground border border-secondary text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
            aria-label="Save current workspace as a bookmarkable URL so you can always come back"
          >
            <Bookmark className="w-4 h-4" />
            <span className="hidden sm:inline">Save as Bookmark</span>
          </button>
          <nav className="flex items-center gap-3 sm:gap-6 md:gap-10 text-sm sm:text-base font-bold">
            <a
              href="#deliverables"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              Growth Roadmap Assets
            </a>
            <span className="w-px h-5 bg-border/70" />
            <a
              href="#workshop"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
              Goal Builder
            </a>
          </nav>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6 space-y-16">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-12 text-center lg:text-left max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              Welcome to your 90 Day Growth Roadmap
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-foreground leading-[1.1]">
              Let's build your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-teal-300">
                90-Day Growth Roadmap
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Your growth roadmap assets are unlocked below. Then move into the
              Goal Builder — review your Strategy, Systems &amp; Processes, and
              Team to commit to your 3 main goals, the actions behind them, and
              the KPIs that prove they're working.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href="#workshop"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-95 transition-all shadow-xl shadow-primary/25 flex items-center justify-center gap-2"
              >
                <span>Start the Goal Builder</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#deliverables"
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-muted hover:bg-muted/80 border border-border text-foreground font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Grab my Growth Roadmap Assets
              </a>
            </div>
          </div>
        </section>

        {/* Visual Session Guide — Overview */}
        <RoadmapSessionGuide />

        {/* Goal Builder Workshop */}
        <section id="workshop" className="scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              The 90-Day Goal Builder
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-foreground tracking-tight">
              Review → 3 Goals → Actions &amp; KPIs
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-2">
              Work top to bottom. Your inputs save to this browser so you can
              return anytime.
            </p>
          </div>

          <div className="space-y-10">
            <RoadmapReviewStep
              activePillar={activePillar}
              setActivePillar={setActivePillar}
              strategyNotes={strategyNotes}
              setStrategyNotes={setStrategyNotes}
              systemsNotes={systemsNotes}
              setSystemsNotes={setSystemsNotes}
              teamNotes={teamNotes}
              setTeamNotes={setTeamNotes}
              pillarsReviewedCount={pillarsReviewedCount}
              persistState={persistState}
            />

            <RoadmapGoalsStep
              goals={goals}
              setGoals={setGoals}
              goalsDefinedCount={goalsDefinedCount}
              persistState={persistState}
              handleReset={handleReset}
              handleManualSave={handleManualSave}
            />

            <div className="rounded-3xl border border-primary/30 bg-primary/5 p-6 md:p-8 text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider">
                <Target className="w-3.5 h-3.5" />
                Your 90-Day Growth Blueprint
              </div>
              <h3 className="text-2xl font-bold font-display text-foreground">
                {3 - goalsDefinedCount === 0
                  ? "All 3 Goals Defined!"
                  : `${3 - goalsDefinedCount} Goals To Go`}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground max-w-xl mx-auto">
                {3 - goalsDefinedCount === 0
                  ? "Your 90-day execution framework is locked in. Export to Markdown, download as CSV, or sync directly into your spreadsheets."
                  : "Finish defining all three goals above, then sync them into your Growth Tracking Spreadsheet and Process Checklist."}
              </p>
              <div className="flex items-center justify-center gap-4 text-xs font-mono text-primary font-semibold pt-2">
                <span>{pillarsReviewedCount}/3 pillars reviewed</span>
                <span>•</span>
                <span>{goalsDefinedCount}/3 goals defined</span>
              </div>
            </div>

            <RoadmapCrmSubmit
              strategyNotes={strategyNotes}
              systemsNotes={systemsNotes}
              teamNotes={teamNotes}
              goals={goals}
            />

            <div id="next-steps" className="scroll-mt-24">
              <RoadmapNextSteps
                strategyNotes={strategyNotes}
                systemsNotes={systemsNotes}
                teamNotes={teamNotes}
                goals={goals}
              />
            </div>
          </div>
        </section>

        {/* Record Results */}
        <section id="record" className="scroll-mt-24">
          <RoadmapExportSync
            strategyNotes={strategyNotes}
            systemsNotes={systemsNotes}
            teamNotes={teamNotes}
            goals={goals}
            sheetSyncUrl={sheetSyncUrl}
            setSheetSyncUrl={setSheetSyncUrl}
            persistState={persistState}
          />
        </section>

        {/* Upgrade Banner */}
        <section className="rounded-3xl border border-primary/40 bg-gradient-to-b from-card via-card to-background p-8 md:p-12 text-center space-y-5 relative overflow-hidden shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Want us to build this with you, in-house?
          </div>

          <h3 className="text-3xl md:text-4xl font-extrabold font-display text-foreground tracking-tight max-w-2xl mx-auto">
            The Accelerator — We Build Your Business Growth Machine With You
          </h3>

          <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A 6-month done-with-you build where our team works alongside you to
            engineer your client acquisition machine in-house — strategy,
            software, systems, and SOPs fully installed. Then keep it running
            with ongoing software &amp; support at{" "}
            <strong className="text-foreground">$197/mo</strong> after the
            build.
          </p>

          <div className="pt-2">
            <a
              href="/accelerator"
              onClick={handleAcceleratorClick}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-95 transition-all shadow-xl shadow-primary/25 cursor-pointer"
            >
              <span>Book a Strategy Session</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Deliverables Grid */}
        <RoadmapDeliverablesSection />
      </main>
    </div>
  );
};

export default Roadmap;
