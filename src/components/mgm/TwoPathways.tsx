import { ArrowRight, Check, GraduationCap, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OFFER } from "@/lib/offer";

const PATHWAY_ICONS = [Settings2, GraduationCap];

export const TwoPathways = () => {
  return (
    <section
      id="pathways"
      className="scroll-mt-24 border-b border-border/40 py-16 md:py-24"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <span className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
            Two pathways
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl lg:text-5xl">
            We manage it, or{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              we train your team to.
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Every growth system goes through the same four stages. You choose
            who runs it.
          </p>
        </div>

        <ol className="mb-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {OFFER.stages.map((s, i) => (
            <li
              key={s.step}
              className="relative rounded-2xl border border-border/60 bg-card px-5 py-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-primary">
                {s.step}
              </p>
              <p className="text-xl font-bold text-foreground">{s.title}</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {s.note}
              </p>
              {i < OFFER.stages.length - 1 && (
                <ArrowRight className="absolute -right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-primary md:block" />
              )}
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {OFFER.pathways.map((p, i) => {
            const Icon = PATHWAY_ICONS[i] ?? Settings2;
            return (
              <article
                key={p.option}
                className={`flex flex-col rounded-3xl bg-card p-8 ${
                  p.contact
                    ? "border border-dashed border-primary/50"
                    : "border-2 border-primary shadow-xl"
                }`}
              >
                <div className="mb-5 flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-primary">
                      {p.option}
                    </p>
                    <h3 className="text-xl font-bold text-foreground">
                      {p.title}
                    </h3>
                  </div>
                </div>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                  {p.summary}
                </p>
                <ul className="mb-6 space-y-2.5">
                  {p.stages.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-foreground">{line}</span>
                    </li>
                  ))}
                </ul>
                <p className="mb-5 mt-auto border-t border-border/50 pt-4 text-sm font-semibold text-foreground">
                  {p.price}
                </p>
                <Button
                  asChild
                  variant={p.contact ? "outline" : "default"}
                  className="w-full rounded-full font-semibold"
                >
                  <a href={p.contact ? "#book-session" : "#offer"}>
                    {p.contact
                      ? "Contact us for details"
                      : "See the managed offer"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
