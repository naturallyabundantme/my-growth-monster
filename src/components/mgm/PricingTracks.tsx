import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Wrench, Layers } from "lucide-react";

const DONE_FOR_YOU_INCLUDES = [
  "Growth machine architecture & engineering, ongoing",
  "New systems, campaigns and automations built for you",
  "We keep hiring and training as your team grows",
  "Ongoing 1-1s with your team (you don't need to attend)",
  "You own everything — accounts, data, SOPs and training library",
];

const GROWTH_OS_INCLUDES = [
  "Growth Monster software — CRM, automations & AI",
  "Learning hub",
  "Resource library",
  "Support portal",
  "Monthly accountability calls",
];

export const PricingTracks = () => {
  return (
    <section
      id="continuity"
      className="scroll-mt-24 py-16 md:py-24 bg-secondary/5 border-b border-border/40"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-14">
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary mb-5">
            Continuity options
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground font-display">
            After the 6 months,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              pick how we keep going.
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Both options start once your 6-month program is done. Pick the level
            of support your team needs — and move between them as you grow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Option 01 — done for you */}
          <div className="relative flex flex-col rounded-3xl border-2 border-primary bg-card p-8 md:p-10 shadow-2xl">
            <div className="absolute -top-3 left-8 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
              Done for you
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <Wrench className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Continuity option 01
                </p>
                <h3 className="text-2xl font-bold text-foreground">
                  Growth Machine Continuity
                </h3>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-7">
              We stay your growth architect and engineering department. Your
              team runs the machine — we keep building, hiring, training and
              coaching them.
            </p>

            <ul className="space-y-3 mb-8 flex-1">
              {DONE_FOR_YOU_INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              asChild
              className="w-full rounded-full text-base py-6 font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all"
            >
              <a href="#book-session">
                Talk through this option
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Option 02 — software & support */}
          <div className="flex flex-col rounded-3xl border border-border/60 bg-card p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <Layers className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Continuity option 02
                </p>
                <h3 className="text-2xl font-bold text-foreground">
                  Growth OS Continuity
                </h3>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-7">
              The stack and the support behind your team: the software they run
              on, the training they learn from, and a monthly accountability
              call to keep the machine improving.
            </p>

            <ul className="space-y-3 mb-8 flex-1">
              {GROWTH_OS_INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              variant="outline"
              asChild
              className="w-full rounded-full text-base py-6 font-semibold border-primary/30 hover:bg-primary/10 hover:text-primary"
            >
              <a href="#build-plan">
                Ask about this option
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Both options begin after your 6-month program. We walk through what
          each one covers — and which fits your team — on your Growth Audit
          call.
        </p>
      </div>
    </section>
  );
};
