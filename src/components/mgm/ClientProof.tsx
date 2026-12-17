import { Card, CardContent } from "@/components/ui/card";
import { BadgeCheck } from "lucide-react";

const CLIENT_LOGOS = [
  {
    src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/579c6768-577a-41e4-94d1-f5c18873847f.png",
    alt: "First National",
  },
  {
    src: "https://vibe.filesafe.space/1797406855886078559/attachments/134f705e-1497-49a0-94d6-638d3e3bbf9a.png",
    alt: "BuyIt4U",
  },
  {
    src: "https://vibe.filesafe.space/1797406855886078559/attachments/d4d5ca77-92d9-4ece-b67b-b37e84f72fb3.png",
    alt: "Kraft People",
  },
  {
    src: "https://vibe.filesafe.space/1797406855886078559/attachments/1dba6563-c1b3-4ca2-8c01-6c792c697e3c.png",
    alt: "The Off-Grid Shop",
  },
  {
    src: "https://vibe.filesafe.space/1797406855886078559/attachments/ecdced79-6dfa-4cb0-b196-cd041f032ede.png",
    alt: "Mi Co",
  },
  {
    src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/776fb6ad-6f30-49a9-9b75-62737b8f449e.png",
    alt: "Ray White",
  },
];

interface Testimonial {
  name: string;
  company?: string;
  initials: string;
  quote?: string;
  video?: { src: string; poster: string };
  source?: "google";
}

/* Only verbatim client words are quoted here. Where we hold a video but not a
   transcript, the card shows the video and no quote — we don't paraphrase a
   client into marketing copy and put it in quotation marks. */
const TESTIMONIALS: Testimonial[] = [
  {
    name: "Anna Woodley",
    company: "Entice Digital Marketing",
    initials: "AW",
    video: {
      src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f95ed6eaf8d2b.mp4",
      poster:
        "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66fc9cd946783e3a55966c89.png",
    },
  },
  {
    name: "Santosh",
    company: "Growth Partner client",
    initials: "SK",
    video: {
      src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447a3b05e73b2a129ef.mp4",
      poster:
        "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/668784478f5b122d3bfb6841.png",
    },
  },
  {
    name: "Reisha Terene",
    company: "Coaching client",
    initials: "RT",
    quote:
      "Hi Josh, When we first started these sessions I was still very much caught up in the reactiveness... I accept that I am 100% in control of how I allow events, comments, external factors & internal fear-based thinking create my reality/experience... Thanks to you Josh & your willingness to listen without judgement & grounding through simple strategies & ways of thinking that have assisted me in getting to the place that I am.",
  },
  {
    name: "Marnie Ndour",
    company: "SpaDigitals",
    initials: "MN",
    video: {
      src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447789b902a06ab2882.mp4",
      poster:
        "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447a3b05eb6baa129ee.png",
    },
  },
  {
    name: "Milo",
    company: "Mi Co. Design & Drafting",
    initials: "ML",
    video: {
      src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/d8eb103f-d691-4eeb-af78-044ef22a4738.mp4",
      poster:
        "https://vibe.filesafe.space/1777526272359360677/attachments/0069cd14-b43c-4407-bd7f-1d07a5e7d5f0.png",
    },
  },
  {
    name: "Ann-Maree",
    company: "SelectWise Property Group",
    initials: "AM",
    quote:
      "Prachi and the Growth Monster team were exceptional to work with. They immediately stepped in to create a key marketing document I required within an extremely tight timeframe. Despite the 24-hour turnaround request, the final proposal was delivered to a very high professional standard, aligned perfectly with my current branding and marketing direction, and met the brief exactly as requested. I truly appreciated the responsiveness, attention to detail, and efficiency of the entire GM team. Thank you for delivering such a polished result so quickly.",
  },
  {
    name: "Cheyne Kilburn",
    company: "Google review · 1-1 coaching",
    initials: "CK",
    source: "google",
    quote:
      "Beautiful little taste of the quality heartfelt work that Kushner does. Even in a short time I was helped gain clarity and perspective and felt so heard. Very grateful for such an experience.",
  },
  {
    name: "Daniel Fuerst",
    company: "NeuralScoops",
    initials: "DF",
    quote:
      "Josh has already been super helpful - I highly recommend reaching out",
  },
  {
    name: "Lainie",
    initials: "LA",
    quote: "…Very informative and knowledgeable…",
  },
];

const GoogleBadge = () => (
  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border/50 bg-background">
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  </span>
);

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
                  className="h-8 w-auto object-contain dark:invert md:h-10"
                />
              ))}
              <svg
                viewBox="0 0 215 56"
                role="img"
                aria-label="Launcha"
                className="h-8 w-auto fill-muted-foreground/70 md:h-10"
              >
                <text
                  x="0"
                  y="44"
                  fontFamily="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
                  fontSize="46"
                  fontWeight="700"
                  letterSpacing="-1.5"
                >
                  Launcha
                </text>
              </svg>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mb-14 max-w-3xl space-y-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          <BadgeCheck className="h-3.5 w-3.5" /> Our clients
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl lg:text-5xl">
          Real people.{" "}
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Real outcomes.
          </span>
        </h2>
        <p className="text-lg text-muted-foreground">
          Businesses and individuals we've worked with across Growth Monster's
          services, from lead generation and automation to coaching. Not all of
          them have been through the 6-month build, which is our newest program.
        </p>
        <p className="mx-auto max-w-2xl text-xs text-muted-foreground">
          No invented numbers. Every quote below is a real client's own words,
          shown verbatim, and the videos are theirs. Individual results vary.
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
                {t.source === "google" && <GoogleBadge />}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);
