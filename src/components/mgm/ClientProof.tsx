import { Card, CardContent } from "@/components/ui/card";
import { BadgeCheck } from "lucide-react";
import {
  CLIENT_LOGOS,
  CLIENT_NAMES_TEXT_ONLY,
  TESTIMONIALS,
} from "@/lib/testimonials";

/* Content lives in src/lib/testimonials.ts — the one source of truth used by
   every page that shows client proof. */
export const ClientProof = () => (
  <section
    id="testimonials"
    className="scroll-mt-24 border-b border-border/40 bg-secondary/5 py-16 md:py-24"
  >
    <div className="container mx-auto max-w-6xl px-4">
      <div className="mb-10 text-center">
        <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Present &amp; past clients
        </p>
      </div>

      {/* Client logo marquee */}
      <div className="mb-16 w-full overflow-hidden opacity-60 transition-all duration-500 hover:opacity-100 [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
        <div className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused] md:gap-20">
          {[1, 2, 3, 4].map((set) => (
            <div
              key={set}
              className="flex items-center gap-12 md:gap-20"
              aria-hidden={set > 1}
            >
              {CLIENT_LOGOS.map((logo) => (
                <img
                  key={`${set}-${logo.alt}`}
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  className={`w-auto object-contain dark:invert ${
                    logo.className ?? "h-8 md:h-10"
                  }`}
                />
              ))}
              {CLIENT_NAMES_TEXT_ONLY.map((name) => (
                <span
                  key={`${set}-${name}`}
                  className="whitespace-nowrap text-sm text-muted-foreground"
                >
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mb-14 max-w-3xl space-y-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          <BadgeCheck className="h-3.5 w-3.5" /> Our clients
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl lg:text-5xl">
          Businesses we've worked with
        </h2>
        <p className="text-lg text-muted-foreground">
          Coaches, consultants and service owners we've supported with systems,
          coaching and follow-up — in their own words, where they've approved
          them.
        </p>
        <p className="mx-auto max-w-2xl text-xs text-muted-foreground">
          The managed click-to-close system is our newest offer, and no client
          has completed a full install yet. Quotes are shown verbatim and the
          videos are the clients' own. Individual results vary.
        </p>
      </div>

      <div className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
        {TESTIMONIALS.map((t) => (
          <Card
            key={`${t.name}-${t.quote ? "quote" : "video"}`}
            className="overflow-hidden break-inside-avoid border-border/50 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
          >
            {t.video && (
              <div
                className="relative w-full bg-black"
                style={{ aspectRatio: "16/9" }}
              >
                <video
                  controls
                  preload="none"
                  poster={t.video.poster}
                  className="absolute inset-0 h-full w-full object-cover"
                >
                  <source src={t.video.src} type="video/mp4" />
                </video>
              </div>
            )}
            <CardContent className="p-6">
              {t.quote && (
                <blockquote className="mb-4 text-sm italic leading-relaxed text-muted-foreground">
                  "{t.quote}"
                </blockquote>
              )}
              <div className="flex items-center gap-3 border-t border-border/40 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-sm font-bold text-primary">
                  {t.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  {t.company && (
                    <p className="text-xs text-muted-foreground">{t.company}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);
