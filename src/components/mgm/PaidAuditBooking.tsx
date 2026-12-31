import { useEffect } from "react";

/* Paid A$997 audit booking + payment widget (books the slot and takes payment). */
const WIDGET_SRC =
  "https://link.growthmonster.app/widget/booking/Sr0UCbpe6xMsgpaC42A8";
const EMBED_SCRIPT = "https://link.growthmonster.app/js/form_embed.js";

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
      id="paid-audit-booking"
      className="mt-10 scroll-mt-24 overflow-hidden rounded-3xl border border-border/60 bg-card p-2 md:p-4"
    >
      <iframe
        src={WIDGET_SRC}
        id="xh2zGWG8G87LOfOgJWp7_1798721295976"
        title="Book and pay for the A$997 Comprehensive Growth Audit"
        allow="payment"
        scrolling="no"
        className="min-h-[700px] w-full overflow-hidden border-none"
      />
    </div>
  );
};
