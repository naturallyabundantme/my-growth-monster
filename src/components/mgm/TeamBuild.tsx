import {
  UserCheck,
  Megaphone,
  Workflow,
  PhoneCall,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const ROLES = [
  {
    icon: UserCheck,
    title: "Growth operator",
    copy: "Owns the machine day to day — the numbers, the priorities, the reporting cadence.",
  },
  {
    icon: Megaphone,
    title: "Media buyer / creative",
    copy: "Runs acquisition, tests creative, and scales what the data proves works.",
  },
  {
    icon: Workflow,
    title: "Automation & CRM specialist",
    copy: "Keeps pipelines, workflows and AI agents clean, connected and improving.",
  },
  {
    icon: PhoneCall,
    title: "Setter / closer",
    copy: "Works the leads the system produces, with scripts and follow-up that convert.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Define the seat",
    copy: "We write the scorecard: outcomes, KPIs, tools and the exact skills the role needs.",
  },
  {
    step: "02",
    title: "Source & interview",
    copy: "We help you source candidates and sit in on interviews so you hire for the system, not a guess.",
  },
  {
    step: "03",
    title: "Train on the machine",
    copy: "Hands-on onboarding inside your live system, backed by SOPs and recorded walkthroughs.",
  },
  {
    step: "04",
    title: "Certify & hand over",
    copy: "Your team proves they can run it without us. Then we move to ongoing 1-1s with them.",
  },
];

export const TeamBuild = () => {
  return (
    <section
      id="team"
      className="scroll-mt-24 py-16 md:py-24 border-b border-border/40"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary mb-5">
              <GraduationCap className="h-3.5 w-3.5" />
              Add-on · Team development & handover
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 tracking-tight text-foreground font-display">
              We hire and train your team —{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                so you don't have to
              </span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              A system is only as good as the people running it. With our Team
              Development & Handover add-on, separate from the managed system,
              we help you define, hire, train and certify the in-house roles
              that operate your growth machine — then hand management over and
              coach them, not you. It's scoped to your team, so contact us for
              details.
            </p>

            <div className="space-y-3">
              {STEPS.map((s) => (
                <div
                  key={s.step}
                  className="flex gap-4 rounded-2xl border border-border/50 bg-secondary/5 p-4"
                >
                  <span className="font-mono text-sm font-bold text-primary shrink-0 pt-0.5">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {s.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {s.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Roles we build with you
            </p>
            {ROLES.map((r) => (
              <div
                key={r.title}
                className="group flex items-start gap-4 rounded-2xl border border-border/50 bg-card p-6 transition-all hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-transform group-hover:scale-110">
                  <r.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{r.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {r.copy}
                  </p>
                </div>
              </div>
            ))}

            <div className="rounded-2xl border border-primary/30 bg-primary/10 p-6">
              <div className="flex items-start gap-3">
                <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-foreground leading-relaxed">
                    <span className="font-semibold">
                      After handover, the 1-1s are with your team.
                    </span>{" "}
                    You don't need to attend — your team is running things now.
                  </p>
                  <a
                    href="#book-session"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Contact us about team development & handover
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
