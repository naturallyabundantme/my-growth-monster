import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileText,
  Search,
} from "lucide-react";
import { PaidAuditBooking } from "@/components/mgm/PaidAuditBooking";

/* A$997 comprehensive growth audit (offer rung 3). Booked and paid in the widget below. */

const INCLUDES = [
  {
    icon: Search,
    title: "Full diagnosis",
    copy: "We go through your follow-up, offer, funnel and numbers from first click to closed job, and find every constraint, not just the first one.",
  },
  {
    icon: FileText,
    title: "Written plan in priority order",
    copy: "Each constraint ranked by what it's costing you, with the checklist that fixes it, so you know what to do first, second and third.",
  },
  {
    icon: CalendarCheck,
    title: "Findings session",
    copy: "We walk you and your team through the report live and answer your questions.",
  },
];

export const PaidAuditSection = () => {
  /* The calendar stays tucked away until someone asks to book — either with the
     button below or any /#book-session link elsewhere on the site. */
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const openIfTargeted = () => {
      if (window.location.hash === "#book-session") setOpen(true);
    };
    openIfTargeted();
    window.addEventListener("hashchange", openIfTargeted);
    return () => window.removeEventListener("hashchange", openIfTargeted);
  }, []);

  return (
    <section
      id="paid-audit"
      className="scroll-mt-24 border-b border-border/40 bg-secondary/5 py-16 md:py-24"
    >
      <div className="container mx-auto max-w-5xl px-4">
        <div className="mb-12 text-center">
          <span className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
            <ClipboardList className="mr-2 h-3.5 w-3.5" /> Next step ·
            Comprehensive audit
          </span>
          <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Want us to find{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              every leak?
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            The free self-audit finds your stage and your tightest constraint.
            The comprehensive audit is done for you: we look at the real
            accounts, calls and numbers, and hand you the whole plan.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {INCLUDES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border/60 bg-card p-6"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mb-2 font-bold text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.copy}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border-2 border-primary bg-card p-8 text-center shadow-2xl md:p-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Comprehensive Growth Audit
          </p>
          <p className="mt-2 font-display text-5xl font-extrabold text-foreground">
            A$997{" "}
            <span className="text-lg font-medium text-muted-foreground">
              once
            </span>
          </p>
          <ul className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm">
            {[
              "Credited to Managed Growth Systems month 1 if you start within 30 days of the report",
              "You give us access and numbers, then attend the findings session",
              "Doing the work is separate. That's whichever step you choose next",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-foreground">{line}</span>
              </li>
            ))}
          </ul>
          <Button
            size="lg"
            asChild
            className="mt-8 rounded-full px-10 py-6 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))]"
          >
            <a href="#book-session" onClick={() => setOpen(true)}>
              Book your audit
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <p className="mt-4 text-xs text-muted-foreground">
            All prices in AUD. No GST is added. No results guarantee.
          </p>
        </div>

        <div id="book-session" className="mt-10 scroll-mt-24">
          {open ? (
            <PaidAuditBooking />
          ) : (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={false}
              aria-controls="book-session"
              className="group flex w-full items-center justify-between gap-4 rounded-3xl border border-border/60 bg-card px-6 py-5 text-left shadow-sm transition-colors hover:border-primary/40 md:px-8"
            >
              <span className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                  <CalendarClock className="h-6 w-6 text-primary" />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold text-foreground md:text-xl">
                    Book your audit
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    Pick a time that suits you — the calendar opens right here.
                  </span>
                </span>
              </span>
              <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-y-0.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
