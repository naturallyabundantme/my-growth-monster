import React from "react";
import { Calculator, Target, CircleCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CalculatorSectionProps {
  currentRev: number;
  setCurrentRev: (val: number) => void;
  targetRev: number;
  setTargetRev: (val: number) => void;
  avgDeal: number;
  setAvgDeal: (val: number) => void;
  closeRate: number;
  setCloseRate: (val: number) => void;
  leadToOpp: number;
  setLeadToOpp: (val: number) => void;
  channel: string;
  setChannel: (val: string) => void;
  newQuarterlyRevNeeded: number;
  dealsNeeded: number;
  oppsNeeded: number;
  demosPerWeek: number;
  leadsRequiredMonthly: number;
  onOpenOptin: () => void;
}

export const RoadmapCalculatorSection: React.FC<CalculatorSectionProps> = ({
  currentRev,
  setCurrentRev,
  targetRev,
  setTargetRev,
  avgDeal,
  setAvgDeal,
  closeRate,
  setCloseRate,
  leadToOpp,
  setLeadToOpp,
  channel,
  setChannel,
  newQuarterlyRevNeeded,
  dealsNeeded,
  oppsNeeded,
  demosPerWeek,
  leadsRequiredMonthly,
  onOpenOptin,
}) => {
  return (
    <section
      id="growth-engine"
      className="py-20 scroll-mt-24 border-b border-border/40"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="relative rounded-3xl border border-border bg-card p-6 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden">
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/15 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-border/80">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
                Interactive 90-Day Offer Engine
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
                The Goal-First Growth Engine & Calculator
              </h2>
              <p className="text-sm md:text-base text-muted-foreground mt-1 max-w-2xl">
                Input your current vs target annual figures. Watch the math
                break down into exact 90-day pipeline targets, daily spreadsheet
                inputs, and milestones.
              </p>
            </div>

            <div className="flex items-center p-1.5 bg-secondary rounded-xl border border-border self-start md:self-auto">
              <span className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-semibold bg-primary text-primary-foreground shadow-sm">
                <Calculator className="w-4 h-4" />
                Growth Engine
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Inputs */}
            <div className="lg:col-span-5 space-y-5 bg-secondary/50 p-6 rounded-2xl border border-border">
              <div className="flex items-center justify-between pb-3 border-b border-border/60">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Your Revenue Variables
                </span>
                <span className="text-xs text-primary font-mono font-medium">
                  Real-time Calculation
                </span>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1.5">
                  <label className="text-foreground">
                    Current Annual Revenue
                  </label>
                  <span className="font-mono text-primary font-bold">
                    ${currentRev.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="2000000"
                  step="25000"
                  className="w-full accent-primary bg-muted rounded-lg h-2 cursor-pointer"
                  value={currentRev}
                  onChange={(e) => setCurrentRev(Number(e.target.value))}
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                  <span>$0</span>
                  <span>$1M</span>
                  <span>$2M</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1.5">
                  <label className="text-foreground">
                    90-Day North Star (Target Annual)
                  </label>
                  <span className="font-mono text-primary font-bold">
                    ${targetRev.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="350000"
                  max="5000000"
                  step="50000"
                  className="w-full accent-primary bg-muted rounded-lg h-2 cursor-pointer"
                  value={targetRev}
                  onChange={(e) => setTargetRev(Number(e.target.value))}
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                  <span>$350,000</span>
                  <span>$2.5M</span>
                  <span>$5.0M</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Avg Deal Value
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-xs text-muted-foreground">
                      $
                    </span>
                    <input
                      type="number"
                      min="500"
                      step="250"
                      className="w-full pl-6 pr-3 py-2 bg-card rounded-lg border border-border text-xs text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                      value={avgDeal}
                      onChange={(e) => setAvgDeal(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Close Rate (%)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="1"
                      max="100"
                      className="w-full px-3 py-2 bg-card rounded-lg border border-border text-xs text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                      value={closeRate}
                      onChange={(e) => setCloseRate(Number(e.target.value))}
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-muted-foreground">
                      %
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Lead to Opp (%)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="1"
                      max="100"
                      className="w-full px-3 py-2 bg-card rounded-lg border border-border text-xs text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                      value={leadToOpp}
                      onChange={(e) => setLeadToOpp(Number(e.target.value))}
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-muted-foreground">
                      %
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Primary Channel
                  </label>
                  <select
                    className="w-full px-3 py-2 bg-card rounded-lg border border-border text-xs text-foreground font-medium focus:outline-none focus:ring-1 focus:ring-primary"
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                  >
                    <option value="all">Full Growth Engine (All)</option>
                    <option value="paid_ads">Paid Acquisition</option>
                    <option value="outbound">Outbound & DMs</option>
                    <option value="organic_content">Content & Organic</option>
                    <option value="partnerships">Strategic Partnerships</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Calculated Results */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-xl bg-secondary/80 border border-border">
                  <div className="text-[11px] font-semibold text-muted-foreground uppercase">
                    90-Day New Rev
                  </div>
                  <div className="text-xl md:text-2xl font-bold text-primary mt-1">
                    ${newQuarterlyRevNeeded.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1">
                    Added run-rate
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-secondary/80 border border-border">
                  <div className="text-[11px] font-semibold text-muted-foreground uppercase">
                    Deals Needed
                  </div>
                  <div className="text-xl md:text-2xl font-bold text-foreground mt-1">
                    {dealsNeeded}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1">
                    @ ${avgDeal.toLocaleString()}/deal
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-secondary/80 border border-border">
                  <div className="text-[11px] font-semibold text-muted-foreground uppercase">
                    Qualified Demos
                  </div>
                  <div className="text-xl md:text-2xl font-bold text-foreground mt-1">
                    {oppsNeeded}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1">
                    ~{demosPerWeek}/week
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-secondary/80 border border-border">
                  <div className="text-[11px] font-semibold text-muted-foreground uppercase">
                    Leads Required
                  </div>
                  <div className="text-xl md:text-2xl font-bold text-primary mt-1">
                    {leadsRequiredMonthly}/mo
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1">
                    Tracked in sheet
                  </div>
                </div>
              </div>

              {/* Milestones Card */}
              <div className="p-5 rounded-2xl bg-secondary/40 border border-border/80 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" />
                    <span className="text-sm font-bold text-foreground">
                      Automated 30 / 60 / 90 Day Milestones
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Formula Calibrated
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-card border border-border/60 hover:border-primary/40 transition-colors">
                    <div className="flex items-center justify-between text-xs font-semibold mb-1">
                      <span className="text-primary font-mono">
                        Day 01 - 30
                      </span>
                      <span className="text-muted-foreground">
                        Foundation & Tracking Setup
                      </span>
                    </div>
                    <p className="text-xs text-foreground/90 leading-relaxed">
                      Foundation & Systems Setup: Install tracking sheet, wire
                      visual process maps, calibrate offer messaging, and
                      generate the first{" "}
                      {Math.round(leadsRequiredMonthly * 0.75)} leads.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-card border border-border/60 hover:border-primary/40 transition-colors">
                    <div className="flex items-center justify-between text-xs font-semibold mb-1">
                      <span className="text-primary font-mono">
                        Day 31 - 60
                      </span>
                      <span className="text-muted-foreground">
                        Marketing Sprint & Velocity
                      </span>
                    </div>
                    <p className="text-xs text-foreground/90 leading-relaxed">
                      Pipeline Velocity & Campaign Sprint: Execute marketing
                      campaign checklist across primary channels, pacing at{" "}
                      {demosPerWeek} qualified discovery calls/week.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-card border border-border/60 hover:border-primary/40 transition-colors">
                    <div className="flex items-center justify-between text-xs font-semibold mb-1">
                      <span className="text-primary font-mono">
                        Day 61 - 90
                      </span>
                      <span className="text-muted-foreground">
                        Scale, Systems & Culture Lock-in
                      </span>
                    </div>
                    <p className="text-xs text-foreground/90 leading-relaxed">
                      Predictable Revenue & Scale: Achieve $
                      {newQuarterlyRevNeeded.toLocaleString()} quarterly run
                      rate with automated tracking, repeatable conversion
                      rhythms, and growth culture team cadences.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-muted-foreground flex items-center gap-2">
                    <CircleCheck className="w-4 h-4 text-primary shrink-0" />
                    <span>
                      Includes all plug-and-play visual process maps & formulas
                    </span>
                  </div>
                  <Button
                    size="sm"
                    onClick={onOpenOptin}
                    className="w-full sm:w-auto rounded-xl font-semibold shadow-lg shadow-primary/20"
                  >
                    Lock in This 90-Day Blueprint
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
