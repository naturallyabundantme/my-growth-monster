import {
  CalendarCheck,
  FileText,
  Inbox,
  MessageSquareReply,
  Repeat,
  TriangleAlert,
} from "lucide-react";

const STEPS = [
  {
    icon: Inbox,
    title: "An enquiry lands",
    detail: "Form, call, DM or Google",
    leak: "Nobody sees it for hours",
    fix: "Instant alert + auto-reply",
  },
  {
    icon: MessageSquareReply,
    title: "First reply",
    detail: "SMS and email",
    leak: "Arrives after they called someone else",
    fix: "Reply in seconds, booking link included",
  },
  {
    icon: FileText,
    title: "Quote sent",
    detail: "Priced and sent",
    leak: "Never chased again",
    fix: "Scheduled follow-up until yes or no",
  },
  {
    icon: CalendarCheck,
    title: "Job booked",
    detail: "Calendar and reminders",
    leak: "No reminder, so they no-show",
    fix: "Automatic reminders",
  },
  {
    icon: Repeat,
    title: "Repeat work",
    detail: "Past customers",
    leak: "The list goes cold",
    fix: "Monthly check-in to past customers",
  },
];

/** Diagram: the five steps every enquiry walks, where it leaks, and the fix. */
export const EnquiryLeakDiagram = () => (
  <section className="border-b border-border/40 bg-secondary/5 py-16 md:py-24">
    <div className="container mx-auto max-w-6xl px-4">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <span className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          Where the work slips away
        </span>
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl">
          You're not short of leads.{" "}
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            You're losing the ones you already have.
          </span>
        </h2>
        <p className="text-lg text-muted-foreground">
          Every enquiry walks the same five steps. Four of them are where work
          quietly falls out — and each one has a simple fix.
        </p>
      </div>

      <ol className="relative grid grid-cols-1 gap-4 md:grid-cols-5">
        <div
          aria-hidden
          className="absolute left-0 right-0 top-8 hidden h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 md:block"
        />
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative flex flex-col">
            <div className="relative z-10 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-primary bg-card shadow-md">
              <s.icon className="h-7 w-7 text-primary" />
              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
            </div>
            <div className="flex flex-1 flex-col rounded-2xl border border-border/60 bg-card p-4 text-center">
              <p className="font-semibold text-foreground">{s.title}</p>
              <p className="mb-3 text-xs text-muted-foreground">{s.detail}</p>
              <p className="mb-2 flex items-start justify-center gap-1.5 rounded-lg bg-destructive/10 px-2 py-1.5 text-xs text-destructive">
                <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {s.leak}
              </p>
              <p className="mt-auto rounded-lg bg-primary/10 px-2 py-1.5 text-xs font-medium text-primary">
                Fix: {s.fix}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-10 text-center text-base text-muted-foreground">
        None of this is a marketing problem. It's a system problem — and it's
        exactly what Managed Growth Systems builds and runs for you.
      </p>
    </div>
  </section>
);
