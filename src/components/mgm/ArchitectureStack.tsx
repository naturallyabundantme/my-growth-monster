import {
  Database,
  Magnet,
  MousePointerClick,
  Workflow,
  Bot,
  Users,
  Repeat,
} from "lucide-react";

const LAYERS = [
  {
    id: "06",
    label: "Team & SOPs",
    note: "Hired, trained, certified",
    icon: Users,
  },
  {
    id: "05",
    label: "AI agents & reporting",
    note: "Decisions, not dashboards",
    icon: Bot,
  },
  {
    id: "04",
    label: "CRM & pipeline ops",
    note: "Every lead accounted for",
    icon: Workflow,
  },
  {
    id: "03",
    label: "Conversion & follow-up",
    note: "Speed-to-lead under 60s",
    icon: MousePointerClick,
  },
  {
    id: "02",
    label: "Acquisition engine",
    note: "Paid, organic, referral",
    icon: Magnet,
  },
  {
    id: "01",
    label: "Data & attribution",
    note: "One source of truth",
    icon: Database,
  },
];

export const ArchitectureStack = () => {
  return (
    <div className="relative rounded-3xl border border-border/60 bg-card p-5 md:p-6 shadow-2xl overflow-hidden">
      {/* top accent */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary/60 to-transparent" />

      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            growth-machine.spec
          </span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
          v6.0
        </span>
      </div>

      <div className="space-y-2.5">
        {LAYERS.map((layer) => (
          <div
            key={layer.id}
            className="group flex items-center gap-3 rounded-xl border border-border/50 bg-secondary/5 px-3.5 py-3 transition-all hover:border-primary/40 hover:bg-primary/5"
          >
            <span className="font-mono text-xs font-semibold text-primary/70 w-6 shrink-0">
              {layer.id}
            </span>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-transform group-hover:scale-110">
              <layer.icon className="h-4 w-4 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-foreground leading-tight">
                {layer.label}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {layer.note}
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
              spec
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3">
        <Repeat className="h-4 w-4 text-primary shrink-0" />
        <p className="text-xs font-medium text-foreground">
          <span className="font-semibold">Self-improving loop:</span> measure →
          learn → rebuild. The system gets sharper every month.
        </p>
      </div>
    </div>
  );
};
