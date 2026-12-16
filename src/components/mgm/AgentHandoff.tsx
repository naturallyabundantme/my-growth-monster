import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Activity,
  ArrowRight,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Handshake,
  ListOrdered,
  Radar,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { useAuditResult } from "@/lib/growthAudit";
import { buildResearchBrief } from "@/lib/researchBrief";

const STEPS = [
  {
    step: "01",
    icon: Activity,
    label: "Audit captured",
    copy: "Your score, bottleneck, secondary constraints and every answer are attached to the request — no intake form to re-fill.",
  },
  {
    step: "02",
    icon: Bot,
    label: "Agents research",
    copy: "Growth Monster agents run the market, competitor and benchmark research for your specific bottleneck and build the brief.",
  },
  {
    step: "03",
    icon: ClipboardCheck,
    label: "QC & QA",
    copy: "A strategist double-checks every number and recommendation against the audit before anything reaches you.",
  },
  {
    step: "04",
    icon: Handshake,
    label: "Live session",
    copy: "You walk in to a relationship-building session with the findings, fix-first plan and team map already on the table.",
  },
];

export const AgentHandoff = () => {
  const audit = useAuditResult();
  const brief = useMemo(
    () => (audit ? buildResearchBrief(audit) : null),
    [audit],
  );

  return (
    <div className="space-y-12">
      {/* Pipeline */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <div
            key={s.step}
            className="relative rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-primary/40 hover:shadow-md"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="font-mono text-xs font-bold text-muted-foreground">
                {s.step}
              </span>
            </div>
            <h3 className="mb-2 text-base font-bold text-foreground">
              {s.label}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {s.copy}
            </p>
            {i < STEPS.length - 1 && (
              <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-primary/40 lg:block" />
            )}
          </div>
        ))}
      </div>

      {/* Brief preview */}
      {brief ? (
        <div className="rounded-3xl border-2 border-primary/30 bg-card p-6 shadow-2xl md:p-9">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-border/50 pb-5">
            <div>
              <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-primary">
                <Sparkles className="h-3.5 w-3.5" /> Brief queued for agents
              </span>
              <h3 className="text-xl font-bold text-foreground font-display md:text-2xl">
                {brief.bottleneckLabel}: {brief.bottleneckTitle}
              </h3>
            </div>
            <span className="rounded-full border border-border/60 bg-secondary/10 px-3 py-1 font-mono text-xs text-muted-foreground">
              {brief.scoreLine}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div>
              <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-foreground">
                <Radar className="h-3.5 w-3.5 text-primary" /> Agent research
                queue
              </p>
              <ul className="space-y-3">
                {brief.researchTasks.map((t) => (
                  <li key={t.title} className="text-sm">
                    <span className="font-semibold text-foreground">
                      {t.title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                      {t.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-foreground">
                <Target className="h-3.5 w-3.5 text-primary" /> Market checks
              </p>
              <ul className="space-y-2.5">
                {brief.marketChecks.map((m) => (
                  <li
                    key={m}
                    className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    {m}
                  </li>
                ))}
              </ul>
              <p className="mt-4 mb-2 font-mono text-[11px] uppercase tracking-widest text-foreground">
                Hypotheses to test
              </p>
              <ul className="space-y-2">
                {brief.hypotheses.map((h) => (
                  <li
                    key={h}
                    className="text-xs leading-relaxed text-muted-foreground"
                  >
                    — {h}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" /> QC / QA
                gate
              </p>
              <ul className="space-y-2.5">
                {brief.qcChecklist.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-4 mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-foreground">
                <ListOrdered className="h-3.5 w-3.5 text-primary" /> Session
                agenda
              </p>
              <ul className="space-y-1.5">
                {brief.agenda.map((a) => (
                  <li
                    key={a.time}
                    className="text-xs leading-relaxed text-muted-foreground"
                  >
                    <span className="font-mono text-foreground">{a.time}</span>{" "}
                    {a.item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-6 border-t border-border/50 pt-4 text-xs text-muted-foreground">
            This is the brief your team reviews before the call. Send it with
            your request and the agents start from your bottleneck, not a blank
            page.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl border border-border/60 bg-secondary/5 p-7 text-center md:p-9">
          <Bot className="mx-auto mb-3 h-8 w-8 text-primary" />
          <h3 className="mb-2 text-lg font-bold text-foreground">
            Your brief is built from the audit
          </h3>
          <p className="mx-auto mb-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Run the two-minute audit and we'll show you the exact research
            queue, market checks and QC gate the agents will work through before
            your session.
          </p>
          <Button asChild className="rounded-full px-6 font-semibold">
            <a href="#growth-audit">
              Run the growth audit
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      )}
    </div>
  );
};

export const AgentHandoffSection = () => (
  <section
    id="handoff"
    className="scroll-mt-24 border-b border-border/40 py-16 md:py-24"
  >
    <div className="container mx-auto max-w-6xl px-4">
      <div className="mb-12 text-center">
        <span className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          <Bot className="mr-2 h-3.5 w-3.5" /> After you request
        </span>
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl lg:text-5xl">
          Your bottleneck goes to{" "}
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            the agents first
          </span>
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Nobody walks into your session cold. The audit triggers the research,
          a strategist QC/QA's the findings, and you get a live session with the
          data and recommendations already on the table.
        </p>
      </div>

      <AgentHandoff />
    </div>
  </section>
);
