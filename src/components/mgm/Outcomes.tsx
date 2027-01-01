import {
  CalendarCheck,
  Check,
  FileText,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Users,
} from "lucide-react";

/*
  Outcome-first copy. Nothing here describes how the work is done internally —
  only what the owner does, what lands back in their hands, and what changes in
  their week.
*/

const GET_BACK = [
  {
    icon: PhoneCall,
    copy: "Every enquiry answered in minutes — even when you're on the tools.",
  },
  {
    icon: MessageSquare,
    copy: "Quotes chased until they answer, without you remembering.",
  },
  {
    icon: CalendarCheck,
    copy: "A diary that fills without you chasing it.",
  },
  {
    icon: FileText,
    copy: "One plain-numbers report a month, not a pile of messages.",
  },
  {
    icon: Users,
    copy: "A team that can run it without you in the room.",
  },
];

/** Hero card: what lands back in the owner's hands. */
export const OutcomeCard = () => (
  <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-2xl md:p-8">
    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary/60 to-transparent" />

    <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-primary">
      What you get back
    </p>
    <h2 className="mb-6 font-display text-xl font-bold leading-tight text-foreground md:text-2xl">
      The week you were promised when you started.
    </h2>

    <ul className="space-y-3.5">
      {GET_BACK.map(({ icon: Icon, copy }) => (
        <li key={copy} className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-4 w-4 text-primary" />
          </span>
          <p className="text-sm leading-relaxed text-foreground">{copy}</p>
        </li>
      ))}
    </ul>

    <div className="mt-6 flex items-start gap-3 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3">
      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <p className="text-xs font-medium leading-relaxed text-foreground">
        You approve every word before it goes out, and you own the system either
        way.
      </p>
    </div>
  </div>
);

const COLUMNS = [
  {
    label: "What you do",
    tone: "muted" as const,
    points: [
      "Approve the words before anything goes out.",
      "Have the real conversations with your customers.",
      "Keep doing the work you're good at.",
    ],
  },
  {
    label: "What you get back",
    tone: "primary" as const,
    points: [
      "Enquiries answered in minutes, day or night.",
      "Quotes followed up until they answer.",
      "Nothing left sitting in someone's head.",
      "One plain-numbers report a month.",
      "A team that can run it without you.",
    ],
  },
  {
    label: "What changes",
    tone: "muted" as const,
    points: [
      "You leave at three for school pick-up.",
      "A day off stops feeling like a risk.",
      "The phone stops being the boss of your day.",
      "You get your evenings back.",
    ],
  },
];

export const OutcomesSection = () => (
  <section className="border-b border-border/40 bg-secondary/5 py-16 md:py-24">
    <div className="container mx-auto max-w-6xl px-4">
      <div className="mb-14 text-center">
        <span className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          What changes for you
        </span>
        <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
          What you do. What you get back.{" "}
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            What changes.
          </span>
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          You stay the owner. We take the chasing, the reporting and the
          remembering — so the business stops running on your evenings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {COLUMNS.map((col) => (
          <div
            key={col.label}
            className={
              col.tone === "primary"
                ? "relative rounded-3xl border-2 border-primary bg-card p-8 shadow-xl"
                : "rounded-3xl border border-border/50 bg-card/60 p-8"
            }
          >
            {col.tone === "primary" && (
              <div className="absolute -top-3 left-8 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                In your hands
              </div>
            )}
            <h3 className="mb-5 text-xl font-bold text-foreground">
              {col.label}
            </h3>
            <ul className="space-y-3">
              {col.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span
                    className={
                      col.tone === "primary"
                        ? "leading-relaxed text-foreground"
                        : "leading-relaxed text-muted-foreground"
                    }
                  >
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
