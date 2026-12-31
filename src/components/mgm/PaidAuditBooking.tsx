import { useEffect } from "react";
import { CalendarClock, CreditCard, FileCheck2, Lock } from "lucide-react";

/* Paid A$997 audit booking + payment widget (books the slot and takes payment). */
const WIDGET_SRC =
  "https://link.growthmonster.app/widget/booking/Sr0UCbpe6xMsgpaC42A8";
const EMBED_SCRIPT = "https://link.growthmonster.app/js/form_embed.js";

const STEPS = [
  { icon: CalendarClock, label: "Pick a time" },
  { icon: CreditCard, label: "Pay A$997 securely" },
  { icon: FileCheck2, label: "We send the access checklist" },
];

export const PaidAuditBooking = () => {
  useEffect(() => {
    // The embed script auto-resizes the iframe to fit the widget.
    if (document.querySelector(`script[src="${EMBED_SCRIPT}"]`)) return;
    const script = document.createElement("script");
    script.src = EMBED_SCRIPT;
    script.type = "text/javascript";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div
      id="book-session"
      className="mt-10 scroll-mt-24 overflow-hidden rounded-3xl border border-border/60 bg-card shadow-xl"
    >
      <div className="border-b border-border/60 bg-secondary/5 p-6 md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
              <CalendarClock className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                Book &amp; pay
              </p>
              <h3 className="font-display text-xl font-bold text-foreground md:text-2xl">
                Comprehensive Growth Audit
              </h3>
            </div>
          </div>
          <ol className="flex flex-wrap gap-2">
            {STEPS.map((s, i) => (
              <li
                key={s.label}
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-3 py-1.5 text-sm text-foreground"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[0.65rem] font-bold text-primary-foreground">
                  {i + 1}
                </span>
                {s.label}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="bg-card p-2 md:p-6">
        <div className="overflow-hidden rounded-2xl">
          <iframe
            src={WIDGET_SRC}
            id="xh2zGWG8G87LOfOgJWp7_1798721295976"
            title="Book and pay for the A$997 Comprehensive Growth Audit"
            allow="payment"
            scrolling="no"
            className="block min-h-[700px] w-full overflow-hidden border-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border/60 bg-secondary/5 px-6 py-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5 text-primary" /> Secure checkout
        </span>
        <span>All prices AUD, no GST added</span>
        <span>Credited to month 1 if you start within 30 days</span>
      </div>
    </div>
  );
};
