import { Compass, ShieldCheck, Sparkles } from "lucide-react";
import { RecapRow } from "@/components/mgm/closer/ui";
import { REINFORCEMENT, type PainLabel } from "@/lib/closerFramework";
import type { AuditResult } from "@/lib/growthAudit";

interface ReinforceStepProps {
  painLabel: PainLabel;
  audit: AuditResult | null;
  painDuration: string;
  tried: string[];
  priority: string;
  concern: string;
  email: string;
  interest: string;
}

export const ReinforceStep = ({
  painLabel,
  audit,
  painDuration,
  tried,
  priority,
  concern,
  email,
  interest,
}: ReinforceStepProps) => (
  <div className="space-y-5">
    <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-5">
      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-primary">
        <Compass className="h-3.5 w-3.5" /> Your diagnosis
      </span>
      <p className="mt-2.5 text-sm font-semibold leading-relaxed text-foreground">
        {painLabel.label}
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        {painLabel.meaning}
      </p>
    </div>

    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {audit && (
        <RecapRow
          label="Audit score"
          value={`${audit.overall}/100 · ${audit.health.label}`}
        />
      )}
      {audit && (
        <RecapRow
          label={audit.hasBottleneck ? "Bottleneck" : "Thinnest layer"}
          value={audit.bottleneckLabel}
        />
      )}
      <RecapRow label="Stuck for" value={painDuration} />
      <RecapRow
        label="Already tried"
        value={tried.length ? tried.join(", ") : ""}
      />
      <RecapRow label="Priority" value={priority} />
      <RecapRow label="Biggest concern" value={concern} />
    </dl>

    <div className="rounded-2xl border border-border/60 bg-card p-5">
      <h4 className="flex items-center gap-2 text-base font-bold text-foreground">
        <Sparkles className="h-4 w-4 text-primary" />
        {REINFORCEMENT.headline}
      </h4>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {REINFORCEMENT.body}
      </p>
      <ul className="mt-3.5 space-y-2">
        {REINFORCEMENT.bullets.map((b) => (
          <li
            key={b}
            className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
          >
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            {b}
          </li>
        ))}
      </ul>
    </div>

    <p className="text-xs text-muted-foreground">
      Sending to {email.trim() || "your email"} · {interest}
    </p>
  </div>
);
