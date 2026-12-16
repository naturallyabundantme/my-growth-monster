import React from "react";
import { Check, CheckCircle2, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CardsSectionProps {
  onOpenOptin: () => void;
}

export const RoadmapCardsSection: React.FC<CardsSectionProps> = ({
  onOpenOptin,
}) => {
  return (
    <section className="py-20 border-b border-border/40">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
            <Download className="w-3.5 h-3.5" />
            100% Free Lead Magnet
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            Get Your Free 90-Day Growth Blueprint
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mt-2">
            Instant access to the Growth Tracking Spreadsheet,
            Strategy-Systems-Culture Playbook, Visual Process Maps, and Process
            Checklist.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <div className="rounded-3xl border border-primary/50 bg-card p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-primary transition-all">
            <div className="absolute -right-12 -top-12 w-40 h-40 bg-primary/10 rounded-full blur-2xl pointer-events-none"></div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono">
                  Digital Engine
                </span>
                <span className="px-2.5 py-1 rounded-full bg-secondary text-xs font-semibold text-muted-foreground">
                  Self-Paced
                </span>
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-2">
                90-Day Blueprint & Roadmap
              </h3>
              <p className="text-xs text-muted-foreground mb-6">
                The complete system for founders and revenue leaders who want
                the exact tools, spreadsheets, and process maps.
              </p>

              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-extrabold text-primary">
                  FREE
                </span>
                <span className="text-sm text-muted-foreground line-through font-mono">
                  $997 Value
                </span>
              </div>

              <div className="text-xs text-muted-foreground mb-6 pb-6 border-b border-border">
                Instant download • Complete spreadsheet & process map access
              </div>

              <ul className="space-y-3 text-xs text-foreground mb-8">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    <strong>Growth Tracking Spreadsheet</strong> (Goal-First
                    Formulas)
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    <strong>Complete Visual Process Maps</strong> (Figma & PDF)
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    <strong>Strategy, Systems & Culture</strong> Playbook
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    <strong>Process Checklist</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Lifetime updates & future template additions</span>
                </li>
              </ul>
            </div>

            <Button
              size="lg"
              onClick={onOpenOptin}
              className="w-full rounded-2xl font-bold py-6 shadow-xl shadow-primary/20"
            >
              Get Free 90-Day Blueprint
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="rounded-3xl border border-border bg-secondary/30 p-8 flex flex-col justify-between relative overflow-hidden group hover:border-primary/40 transition-all">
            <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Most Popular • Membership
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono">
                  VIP Growth Monster
                </span>
                <span className="px-2.5 py-1 rounded-full bg-secondary text-xs font-semibold text-muted-foreground">
                  Recurring Membership
                </span>
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-2">
                VIP Growth Monster Membership
              </h3>
              <p className="text-xs text-muted-foreground mb-6">
                Everything in the free 90-Day Blueprint plus the full software
                suite and continuous growth support to execute it month after
                month.
              </p>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-foreground">
                  $197
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  / month
                </span>
              </div>

              <div className="text-xs text-muted-foreground mb-6 pb-6 border-b border-border">
                Monthly subscription • Cancel anytime • All-inclusive access
              </div>

              <ul className="space-y-3 text-xs text-foreground mb-8">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    <strong>Everything in the free 90-Day Blueprint</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    <strong>Learning Hub</strong> — guided growth curriculum &
                    playbooks
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    <strong>Process & Template Library</strong> — sheets, maps &
                    SOPs
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    <strong>Support Portal</strong> — priority advisory &
                    reviews
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    <strong>All-in-one growth automation software</strong>
                  </span>
                </li>
              </ul>
            </div>

            <Button
              size="lg"
              variant="secondary"
              asChild
              className="w-full rounded-2xl font-bold py-6 border border-border hover:bg-secondary"
            >
              <a href="/accelerator-optin">
                Join VIP Growth Monster
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
