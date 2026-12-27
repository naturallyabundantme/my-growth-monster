import { Check } from "lucide-react";

const PHASES = [
  {
    month: "Month 01",
    title: "Audit & architecture",
    copy: "We map your funnel from click to close, audit your data, and draw the blueprint for the system we're going to build.",
    deliverables: [
      "Growth diagnostic",
      "System architecture map",
      "Install roadmap",
    ],
  },
  {
    month: "Month 01–02",
    title: "Hire & train your team",
    copy: "We write the role scorecards, sit in on interviews, and start training your people on the system they're about to own — so the team is in place before the build lands.",
    deliverables: [
      "Role scorecards & hiring",
      "Hands-on training",
      "SOP library",
    ],
  },
  {
    month: "Month 02",
    title: "Foundation build",
    copy: "Tracking, CRM, pipelines and attribution go in next — so every dollar and every lead is measured from the start.",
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
    month: "Month 03",
    title: "Teach your team to run everything",
    copy: "We hand over the controls while we're still beside you. Your team runs the machine, the follow-up and the reporting with us watching — until they can run it without us.",
    deliverables: [
      "SOPs & recorded walkthroughs",
      "Team certification",
      "Automation & reporting loops",
    ],
  },
  {
    month: "Month 04+",
    title: "Run, stay & hand over",
    copy: "The machine is installed and your team is running it. We stay on as accountability partners — a monthly team check-in, a performance audit and accountability, with 1-1s with your team, not you.",
    deliverables: [
      "Monthly team check-in",
      "Performance audit",
      "Accountability",
    ],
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
            The install
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground font-display">
            From blank page to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              click-to-close system
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Months 1–3 we install the machine and teach your team to run
            everything. From month 4 we run it with you and stay on as
            accountability partners through the 12-month growth management
            commitment — handover whenever you're ready. The capability stays in
            your business.
          </p>
        </div>

        <div className="relative">
          {/* rail */}
          <div className="hidden md:block absolute left-[7.5rem] top-2 bottom-2 w-px bg-border" />

          <div className="space-y-4">
            {PHASES.map((phase) => (
              <div
                key={phase.month}
                className="relative grid grid-cols-1 md:grid-cols-[7.5rem_1fr] gap-4 md:gap-8 items-start"
              >
                <div className="flex md:justify-end md:pr-6 items-center gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                    {phase.month}
                  </span>
                </div>

                <div className="relative rounded-2xl border border-border/50 bg-card p-6 md:p-7 transition-all hover:border-primary/40 hover:shadow-md">
                  <span className="hidden md:block absolute -left-[2.15rem] top-8 h-3 w-3 rounded-full border-2 border-background bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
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
