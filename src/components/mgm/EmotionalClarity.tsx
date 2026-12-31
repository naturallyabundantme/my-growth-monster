import { ArrowRight, Moon, Sun } from "lucide-react";

const BEFORE_IMAGE =
  "https://vibe.filesafe.space/1797406855886078559/assets/014ec8a6-b4cd-4b8d-825d-005cd4da50d9.png";
const AFTER_IMAGE =
  "https://vibe.filesafe.space/1797406855886078559/assets/cb0cd9ea-5f34-41ed-9794-48967dc1e003.png";

const NOW = [
  "It's 9pm and you're still in the ute, replying to enquiries.",
  "A quote went out last week. You meant to chase it. You didn't.",
  "You missed a call on the job — and they rang someone else.",
  "A day off feels like a risk, not a reward.",
];

const AFTER = [
  "A missed call gets a text back while you're still on the tools.",
  "Quotes get followed up on schedule — without you remembering.",
  "Once a month you read one plain-numbers report, not a pile of messages.",
  "You leave at three for school pick-up, and the business keeps moving.",
];

/** The feeling of the problem and the feeling of the fix — no outcome claims. */
export const EmotionalClarity = () => (
  <section className="border-b border-border/40 py-16 md:py-24">
    <div className="container mx-auto max-w-6xl px-4">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <span className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          Be honest with yourself
        </span>
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl lg:text-5xl">
          You're fully booked.{" "}
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            But everything still runs through you.
          </span>
        </h2>
        <p className="text-lg leading-relaxed text-muted-foreground">
          You didn't start a business to become its answering machine. You
          started it for freedom, for your family, and to do work you're proud
          of. Somewhere along the way, the business started running you.
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]">
        <article className="overflow-hidden rounded-3xl border border-border/60 bg-card">
          <img
            src={BEFORE_IMAGE}
            alt="A tired service business owner answering enquiries in his ute late at night"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="p-6 md:p-8">
            <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <Moon className="h-4 w-4" /> Right now
            </p>
            <ul className="space-y-3">
              {NOW.map((line) => (
                <li
                  key={line}
                  className="border-l-2 border-border pl-4 text-base leading-relaxed text-muted-foreground"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </article>

        <div className="flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
            <ArrowRight className="h-6 w-6 rotate-90 lg:rotate-0" />
          </div>
        </div>

        <article className="overflow-hidden rounded-3xl border-2 border-primary bg-card shadow-xl">
          <img
            src={AFTER_IMAGE}
            alt="A service business owner pushing his daughter on a swing at the park on a weekday afternoon"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="p-6 md:p-8">
            <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
              <Sun className="h-4 w-4" /> When the system carries it
            </p>
            <ul className="space-y-3">
              {AFTER.map((line) => (
                <li
                  key={line}
                  className="border-l-2 border-primary pl-4 text-base leading-relaxed text-foreground"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>

      <p className="mx-auto mt-10 max-w-2xl text-center text-lg font-medium text-foreground">
        This isn't about working harder. It's about not being the only thing
        holding it all together.
      </p>
    </div>
  </section>
);
