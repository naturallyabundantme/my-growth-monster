import { Check } from "lucide-react";

interface Phase {
  month: string;
  title: string;
  copy: string;
  deliverables: string[];
  /** Part of the separate Team Development & Handover add-on. */
  addOn?: boolean;
}

const PHASES: Phase[] = [
  {
    month: "Month 01",
    title: "Strategy & architecture",
    copy: "We map your funnel from click to close, audit your data, and set the growth strategy and blueprint for the system we're going to build.",
    deliverables: [
      "Growth diagnostic",
      "Growth strategy",
      "System architecture map",
    ],
  },
  {
    month: "Months 01–03",
    title: "Team training",
    copy: "Your team is trained from day one — on the strategy, the system and the follow-up — backed by SOPs, templates and recorded walkthroughs, so they know exactly how it works.",
    deliverables: [
      "Hands-on team training",
      "SOPs & recorded walkthroughs",
      "Learning hub access",
    ],
  },
  {
    month: "Month 02",
    title: "System build",
    copy: "Tracking, CRM, pipelines, automations and attribution go in — so every dollar and every lead is measured and followed up from the start.",
    deliverables: [
      "CRM & pipeline build",
      "Tracking & attribution",
      "Core automations",
    ],
  },
  {
    month: "Month 03",
    title: "Acquisition live",
    copy: "We launch your acquisition engine — offers, creative, landing pages and campaigns — inside your own accounts.",
    deliverables: [
      "Offer & funnel build",
      "Campaign launch",
      "Speed-to-lead follow-up",
    ],
  },
  {
    month: "Month 04+",
    title: "Automation management & performance auditing",
    copy: "The system is built and your team is trained. We manage the automation, audit system performance every month and keep supporting and guiding your team — so the machine keeps improving itself.",
    deliverables: [
      "Automation management",
      "System performance audit",
      "Ongoing training support & guidance",
      "Monthly team check-in & accountability",
    ],
  },
  {
    month: "When ready",
    title: "Hiring, certification & handover",
    copy: "Via the Team Development & Handover add-on: we help you hire, certify your team and move management in-house, then stay on as accountability coaches, performance educators and strategic advisors. Scoped to your team — contact us for details.",
    deliverables: [
      "Role scorecards & hiring",
      "Team certification",
      "Management handover",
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
            From blank page to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              self-improving system
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Months 1–3: team training, strategy and the system build. From month
            4: automation management, system performance auditing and ongoing
            training support &amp; guidance. Hiring, certification and handover
            are a separate add-on — contact us for details.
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
                      Add-on · Contact us
                    </a>
                  )}
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {phase.copy}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {phase.deliverables.map((d) => (
                      <li
                        key={d}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-secondary/5 px-3 py-1 text-xs font-medium text-foreground"
                      >
                        <Check className="h-3 w-3 text-primary" />
                        {d}
                      </li>
                    ))}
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
