import { ArrowRight, Check } from "lucide-react";

interface Deliverable {
  label: string;
  /** Optional in-page link, e.g. to an add-on in the offer section. */
  href?: string;
}

interface Phase {
  month: string;
  title: string;
  copy: string;
  deliverables: (string | Deliverable)[];
  /** An optional add-on, not part of Managed Growth Systems. */
  addOn?: boolean;
}

const PHASES: Phase[] = [
  {
    month: "Month 01",
    title: "Audit",
    copy: "We look at your enquiries, missed follow-ups, average job value and close rate, and show you the leak in your own numbers.",
    deliverables: [
      "Follow-up audit",
      "Leak in your numbers",
      "Priorities",
      { label: "Run the free self-audit", href: "#growth-audit" },
    ],
  },
  {
    month: "Months 01–02",
    title: "Design",
    copy: "We set the strategy and plan the follow-up system: new enquiries, quote follow-up, nurture and booking. You approve the exact copy and offers.",
    deliverables: ["Strategy", "System plan", "Copy for your approval"],
  },
  {
    month: "Months 02–03",
    title: "Build",
    copy: "We build the pipeline, automations, follow-up and nurture in your accounts, with tracking so every enquiry is accounted for.",
    deliverables: ["Pipeline", "Automations", "Follow-up & nurture"],
  },
  {
    month: "Month 04+",
    title: "Manage",
    copy: "We keep the system running, handle the content, and report the numbers every month. Your team handles the real customer conversations.",
    deliverables: [
      "End-to-end management",
      "Daily short content + weekly longer piece",
      "Monthly reporting",
      "Initial PAYG credit included",
    ],
  },
  {
    month: "Ongoing",
    title: "Improve",
    copy: "We maximise what's working and test what could work better, so the system keeps getting sharper month after month.",
    deliverables: [
      "Maximise what works",
      "Test and measure",
      "Monthly priorities",
    ],
  },
  {
    month: "When ready",
    title: "Add ads or coaching",
    copy: "Once follow-up stops leaking, add Ads Growth (per platform) or Performance Coaching & Accountability (per member). A$2,997/mo for months 1–3, then A$1,997/mo each.",
    deliverables: [
      { label: "Ads Growth", href: "#add-on-ads-growth" },
      { label: "Performance Coaching", href: "#add-on-performance-coaching" },
    ],
    addOn: true,
  },
];

export const BuildTimeline = () => {
  return (
    <section
      id="build"
      className="scroll-mt-24 py-16 md:py-24 bg-secondary/5 border-b border-border/40"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-14">
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary mb-5">
            How it runs
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground font-display">
            Audit, design, build,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              then we manage and improve it
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Months 1–3: we audit, design and build your follow-up system. From
            month 4: we manage it, improve it and report back. Ads and coaching
            are optional add-ons.
          </p>
        </div>

        <div className="relative">
          {/* rail */}
          <div className="hidden md:block absolute left-[7.5rem] top-2 bottom-2 w-px bg-border" />

          <div className="space-y-4">
            {PHASES.map((phase) => (
              <div
                key={phase.title}
                className="relative grid grid-cols-1 md:grid-cols-[7.5rem_1fr] gap-4 md:gap-8 items-start"
              >
                <div className="flex md:justify-end md:pr-6 items-center gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                    {phase.month}
                  </span>
                </div>

                <div
                  className={`relative rounded-2xl border bg-card p-6 md:p-7 transition-all hover:border-primary/40 hover:shadow-md ${
                    phase.addOn
                      ? "border-dashed border-primary/40"
                      : "border-border/50"
                  }`}
                >
                  <span className="hidden md:block absolute -left-[2.15rem] top-8 h-3 w-3 rounded-full border-2 border-background bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
                  {phase.addOn && (
                    <a
                      href="#book-session"
                      className="mb-2 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary hover:bg-primary/20"
                    >
                      Optional add-on
                    </a>
                  )}
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {phase.copy}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {phase.deliverables.map((raw) => {
                      const d = typeof raw === "string" ? { label: raw } : raw;
                      return (
                        <li key={d.label}>
                          {d.href ? (
                            <a
                              href={d.href}
                              className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary underline-offset-4 transition-colors hover:bg-primary/20 hover:underline"
                            >
                              {d.label}
                              <ArrowRight className="h-3 w-3" />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-secondary/5 px-3 py-1 text-xs font-medium text-foreground">
                              <Check className="h-3 w-3 text-primary" />
                              {d.label}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
