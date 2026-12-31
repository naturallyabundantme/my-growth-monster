import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  Check,
  ChevronDown,
  Compass,
  FileText,
  Gauge,
  GraduationCap,
  Hammer,
  Layers,
  LifeBuoy,
  Minus,
  Rocket,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { OFFER, OFFER_TERMS_NOTE } from "@/lib/offer";
import { AddOnTabs } from "@/components/mgm/AddOnTabs";

const BOOKING_LINK = "#book-session";

const TEAM_IMAGE =
  "https://vibe.filesafe.space/1797406855886078559/assets/314a42ec-c5e9-4294-bc43-d7264eb39d3f.png";

const PORTAL_ICONS = [GraduationCap, FileText, BookOpenCheck, LifeBuoy];
const GROUP_ICONS = [Hammer, Settings2, BarChart3];

export const OfferBreakdown = () => {
  return (
    <section
      id="offer"
      className="scroll-mt-24 border-b border-border/40 bg-secondary/5 py-16 md:py-24"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-14 text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" /> The offer
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl lg:text-5xl">
            Strategy &amp; automation that{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              sets founders free.
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {OFFER.intro}
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {/* Core — full width, two balanced columns inside */}
          <div className="relative rounded-3xl border-2 border-primary bg-card p-7 shadow-2xl md:p-10">
            <div className="absolute -top-3 left-8 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
              Done for you
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
              {/* Left: what it is and what it costs */}
              <div className="flex flex-col">
                <div className="mb-5 flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Rocket className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      Built and managed
                    </p>
                    <h3 className="text-2xl font-bold text-foreground md:text-3xl">
                      {OFFER.core.name}
                    </h3>
                  </div>
                </div>
                <p className="mb-6 text-lg leading-relaxed text-foreground">
                  {OFFER.core.promise}
                </p>

                <img
                  src={TEAM_IMAGE}
                  alt="The Growth Monster team reviewing a client's follow-up pipeline on a video call"
                  loading="lazy"
                  className="mb-7 aspect-video w-full rounded-2xl border border-border/50 object-cover"
                />

                {/* Price, as a simple two-step timeline */}
                <div className="mb-2 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
                  {OFFER.core.prices.map((p, i) => (
                    <Fragment key={p.label}>
                      {i === 1 && (
                        <div className="flex items-center justify-center text-primary">
                          <ArrowRight className="h-5 w-5 rotate-90 sm:rotate-0" />
                        </div>
                      )}
                      <div className="rounded-2xl border border-border/60 bg-secondary/5 px-5 py-4">
                        <p className="font-mono text-[11px] uppercase tracking-widest text-primary">
                          {p.label.split(" · ")[0]}
                        </p>
                        <p className="mt-1 text-3xl font-bold tracking-tight text-foreground">
                          {p.price}
                          <span className="text-sm font-medium text-muted-foreground">
                            {p.unit}
                          </span>
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {p.note}
                        </p>
                      </div>
                    </Fragment>
                  ))}
                </div>
                <p className="mb-8 text-xs leading-relaxed text-muted-foreground">
                  {OFFER.core.termNote}
                </p>

                <Button
                  size="lg"
                  asChild
                  className="mt-auto w-full rounded-full py-6 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))] transition-all hover:shadow-[0_0_40px_-5px_hsl(var(--primary))]"
                >
                  <a href={BOOKING_LINK}>
                    Book a Growth Audit
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>

              {/* Right: what happens, your part, what's not included */}
              <div className="flex flex-col">
                <div className="mb-6 space-y-4">
                  {OFFER.core.groups.map((g, i) => {
                    const Icon = GROUP_ICONS[i] ?? Check;
                    return (
                      <div
                        key={g.title}
                        className="rounded-2xl border border-border/50 bg-secondary/5 p-5"
                      >
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <Icon className="h-5 w-5 text-primary" />
                            <p className="text-base font-bold text-foreground">
                              {g.title}
                            </p>
                          </div>
                          <span className="rounded-full bg-primary/10 px-3 py-0.5 font-mono text-[11px] uppercase tracking-wider text-primary">
                            {g.when}
                          </span>
                        </div>
                        <ul className="space-y-2">
                          {g.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                <div className="mb-3 rounded-2xl border border-primary/25 bg-primary/5 p-5">
                  <p className="mb-2 flex items-center gap-2 text-sm font-bold text-foreground">
                    <Users className="h-4 w-4 text-primary" /> Your part
                  </p>
                  <p className="text-sm leading-relaxed text-foreground">
                    {OFFER.core.youDo.join(" · ")}
                  </p>
                </div>

                <details className="group rounded-2xl border border-border/50 px-5 py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-foreground">
                    What's not included
                    <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="mt-3 space-y-2">
                    {OFFER.core.notIncluded.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {OFFER.core.usageNote}
                  </p>
                </details>
              </div>
            </div>
          </div>

          {/* Add-ons — full width */}
          <div className="rounded-3xl border border-border/60 bg-card p-7 md:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Layers className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Combine as you grow
                </p>
                <h3 className="text-lg font-bold text-foreground">Add-ons</h3>
              </div>
            </div>

            <AddOnTabs />

            <p className="mt-5 border-t border-border/50 pt-4 text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">Full stack:</span>{" "}
              {OFFER.fullStack}
            </p>
          </div>
        </div>

        {/* Where you are now — free self-audit + the growth stages page */}
        <div className="mt-8 w-full rounded-3xl border border-border/60 bg-card p-7 md:p-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Compass className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                Start where you are
              </p>
              <h3 className="text-lg font-bold text-foreground">
                Not sure which stage you're at?
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href="#growth-audit"
              className="rounded-2xl border border-primary/40 bg-primary/5 p-5 transition-colors hover:bg-primary/10"
            >
              <p className="flex items-center gap-2 text-base font-semibold text-foreground">
                <Gauge className="h-4 w-4 text-primary" /> Run the free
                self-audit
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Six questions, two minutes, no email. It names the leak in your
                own numbers and the order we'd fix it in.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Start the audit <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
            <a
              href="/growth-stages"
              className="rounded-2xl border border-border/60 bg-secondary/5 p-5 transition-colors hover:border-primary/40"
            >
              <p className="flex items-center gap-2 text-base font-semibold text-foreground">
                <Compass className="h-4 w-4 text-primary" /> See the growth
                stages
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Every stage from the free self-audit to managed systems: the
                pain at that stage, and the opportunity our services open up.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Compare the stages <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </div>

        {/* Terms */}
        <div className="mt-8 rounded-3xl border border-border/60 bg-card p-7 md:p-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                How the terms work
              </p>
              <h3 className="text-lg font-bold text-foreground">
                Clear terms. No surprise invoices.
              </h3>
            </div>
          </div>

          <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {OFFER.terms.map((t) => (
              <li
                key={t.label}
                className="rounded-2xl border border-border/50 bg-secondary/5 p-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-widest text-primary">
                  {t.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                  {t.note}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted-foreground">
            {OFFER_TERMS_NOTE}
          </p>
        </div>

        {/* Growth Portal */}
        <div className="mt-8 rounded-3xl border border-border/60 bg-card p-7 md:p-8">
          <div className="mb-6 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <BookOpenCheck className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                Free · Training, not software
              </p>
              <h3 className="text-lg font-bold text-foreground">
                {OFFER.portal.title}
              </h3>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {OFFER.portal.intro}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {OFFER.portal.cards.map((card, i) => {
              const Icon = PORTAL_ICONS[i] ?? Check;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-border/50 bg-secondary/5 p-4"
                >
                  <div className="mb-2 flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0 text-primary" />
                    <p className="text-sm font-semibold text-foreground">
                      {card.title}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
