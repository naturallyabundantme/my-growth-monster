import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Wrench, Layers } from "lucide-react";

const BOOKING_LINK =
  "https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu";

const BUILD_INCLUDES = [
  "Growth machine architecture & engineering — built in your accounts",
  "Full build: data, acquisition, conversion, CRM, automation & AI agents",
  "We hire and train your in-house team",
  "6-month program with weekly build sprints",
  "Ongoing 1-1s with your team after handover (you don't need to attend)",
  "You own everything — accounts, data, SOPs and training library",
];

const SOFTWARE_INCLUDES = [
  "Growth Monster software — CRM, automations & AI",
  "Learning hub",
  "Resource library",
  "Support portal",
  "Monthly accountability calls",
];

export const PricingTracks = () => {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 py-16 md:py-24 bg-secondary/5 border-b border-border/40"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-14">
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary mb-5">
            Two ways to start
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground font-display">
            Done for you, or{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              run it yourself
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have us architect, build and staff the whole machine — or start with
            the software, training and support that powers it.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Track 01 — Build */}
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
                  Track 01
                </p>
                <h3 className="text-2xl font-bold text-foreground">
                  Growth Machine Build
                </h3>
              </div>
            </div>

            <div className="flex items-end gap-2 mb-2">
              <span className="text-sm text-muted-foreground pb-2">
                starts at
              </span>
              <span className="text-5xl font-extrabold tracking-tight text-foreground font-display">
                $2,000
              </span>
              <span className="text-lg text-muted-foreground pb-1">/mo</span>
            </div>
            <p className="text-sm text-muted-foreground mb-7">
              6-month program. At the end you have your own in-house growth
              machine.
            </p>

            <ul className="space-y-3 mb-8 flex-1">
              {BUILD_INCLUDES.map((item) => (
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
              <a href={BOOKING_LINK}>
                Apply for the 6-month build
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Track 02 — Software */}
          <div className="flex flex-col rounded-3xl border border-border/60 bg-card p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <Layers className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Track 02
                </p>
                <h3 className="text-2xl font-bold text-foreground">
                  Growth OS
                </h3>
              </div>
            </div>

            <div className="flex items-end gap-2 mb-2">
              <span className="text-5xl font-extrabold tracking-tight text-foreground font-display">
                $197
              </span>
              <span className="text-lg text-muted-foreground pb-1">/mo</span>
            </div>
            <p className="text-sm text-muted-foreground mb-7">
              The software, learning hub and support portal behind every build —
              with monthly accountability calls.
            </p>

            <ul className="space-y-3 mb-8 flex-1">
              {SOFTWARE_INCLUDES.map((item) => (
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
              <a href="/saas">
                Start with Growth OS
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Most partners start on Growth OS, then graduate into the 6-month build
          when they're ready to hand it over.
        </p>
      </div>
    </section>
  );
};
