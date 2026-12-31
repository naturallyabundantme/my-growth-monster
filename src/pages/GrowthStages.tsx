import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { GROWTH_STAGES } from "@/lib/growthStages";
import { OFFER } from "@/lib/offer";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Compass,
  Minus,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const GrowthStages = () => (
  <div className="w-full bg-background">
    <SEOHead
      title="Growth Stages: The Pain and the Fix | Growth Monster"
      description="Every growth stage for Australian service businesses — the pain you feel at each one, the opportunity it opens, and the Growth Monster service that fixes it."
      canonical="/growth-stages"
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Growth stages for service businesses",
          description:
            "The pain at each growth stage and the Growth Monster service that addresses it.",
          itemListElement: GROWTH_STAGES.map((stage, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${stage.name} — ${stage.price}`,
            description: stage.summary,
          })),
        },
      ]}
    />

    {/* Hero */}
    <section className="relative overflow-hidden border-b border-border/40 pt-20 pb-16 md:pt-28 md:pb-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]" />
      <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          <Sparkles className="h-3.5 w-3.5" /> Growth stages
        </span>
        <h1 className="mb-5 text-4xl font-bold leading-[1.1] tracking-tight text-foreground font-display md:text-5xl lg:text-6xl">
          Find your stage.{" "}
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Then fix the leak holding it.
          </span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Every stage of growth has its own pain, and its own opportunity.
          Here's what each one feels like from the owner's chair — and what we
          do about it.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            asChild
            className="w-full rounded-full px-8 py-6 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))] sm:w-auto"
          >
            <a href="/#growth-audit">
              Run the free self-audit
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="w-full rounded-full border-primary/20 px-8 py-6 text-base font-semibold hover:bg-primary/10 hover:text-primary sm:w-auto"
          >
            <a href="/#book-session">Book the A$997 audit</a>
          </Button>
        </div>
      </div>
    </section>

    {/* The stages */}
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="space-y-6">
          {GROWTH_STAGES.map((stage) => (
            <article
              key={stage.id}
              id={stage.id}
              className="scroll-mt-24 rounded-3xl border border-border/60 bg-card p-6 md:p-8"
            >
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary font-mono text-sm font-bold text-primary-foreground">
                    {stage.step}
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-foreground md:text-2xl">
                      {stage.name}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {stage.summary}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  {stage.price}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-border/60 bg-secondary/5 p-5">
                  <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    <AlertTriangle className="h-4 w-4" /> The pain
                  </p>
                  <ul className="space-y-2.5">
                    {stage.pain.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                      >
                        <Minus className="mt-0.5 h-4 w-4 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-primary/25 bg-primary/5 p-5">
                  <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground">
                    <TrendingUp className="h-4 w-4 text-primary" /> The
                    opportunity
                  </p>
                  <ul className="space-y-2.5">
                    {stage.opportunity.map((item) => (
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
              </div>

              <a
                href={stage.cta.href}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                {stage.cta.label}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* Prices at a glance */}
    <section className="border-y border-border/40 bg-secondary/5 py-16 md:py-20">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="mb-8 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
            <Compass className="h-3.5 w-3.5" /> At a glance
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl">
            Every stage, and what it costs
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            All prices AUD, no GST added. Ad spend is always separate and paid
            by you directly to Meta or Google.
          </p>
        </div>

        <ul className="space-y-3">
          {OFFER.ladder.map((rung) => (
            <li
              key={rung.step}
              className={`flex w-full flex-col gap-2 rounded-2xl border px-5 py-4 sm:flex-row sm:items-start sm:gap-4 ${
                rung.highlight
                  ? "border-primary/40 bg-primary/5"
                  : "border-border/50 bg-card"
              }`}
            >
              <span className="w-7 shrink-0 font-mono text-sm font-bold text-primary">
                {rung.step}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-base font-semibold leading-tight text-foreground">
                    {rung.label}
                  </p>
                  <p className="font-mono text-sm font-bold text-primary">
                    {rung.price}
                  </p>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {rung.note}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {OFFER.ladderNote}
        </p>
      </div>
    </section>

    {/* Closing CTA */}
    <section className="relative overflow-hidden py-20 md:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]" />
      <div className="container relative z-10 mx-auto max-w-3xl px-4 text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl">
          Not sure which stage you're at?
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Run the free self-audit and it will tell you. Six questions, two
          minutes, no email.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            asChild
            className="w-full rounded-full px-8 py-6 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))] sm:w-auto"
          >
            <a href="/#growth-audit">
              Run the free self-audit
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="w-full rounded-full border-primary/20 px-8 py-6 text-base font-semibold hover:bg-primary/10 hover:text-primary sm:w-auto"
          >
            <a href="/#book-session">Book the A$997 audit</a>
          </Button>
        </div>
      </div>
    </section>
  </div>
);

export default GrowthStages;
