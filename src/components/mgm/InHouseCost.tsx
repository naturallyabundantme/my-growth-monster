import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BadgeDollarSign,
  Check,
  Globe2,
  Handshake,
  Info,
  MapPin,
  Users,
} from "lucide-react";
import { OFFER } from "@/lib/offer";

const BOOKING_LINK = "#book-session";

type Region = "onShore" | "remote";

const TABS: { key: Region; icon: typeof MapPin }[] = [
  { key: "onShore", icon: MapPin },
  { key: "remote", icon: Globe2 },
];

export const InHouseCost = () => {
  const [region, setRegion] = useState<Region>("onShore");
  const cost = OFFER.inHouse[region];

  return (
    <section
      id="in-house"
      className="scroll-mt-24 border-b border-border/40 py-16 md:py-24"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-14 text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
            <BadgeDollarSign className="h-3.5 w-3.5" /> The real cost
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl lg:text-5xl">
            What in-house growth{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              actually costs.
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {OFFER.inHouse.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
          {/* Labour cost */}
          <div className="rounded-3xl border border-border/60 bg-card p-7 md:p-8 lg:col-span-3">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Indicative salaries · AUD
                </p>
                <h3 className="text-lg font-bold text-foreground">
                  The four seats a growth machine needs
                </h3>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Where the team is hired"
              className="mb-5 grid grid-cols-2 gap-1.5 rounded-full border border-border/60 bg-secondary/10 p-1.5"
            >
              {TABS.map(({ key, icon: Icon }) => {
                const active = region === key;
                return (
                  <button
                    key={key}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setRegion(key)}
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {OFFER.inHouse[key].label}
                  </button>
                );
              })}
            </div>

            <ul className="divide-y divide-border/50">
              {cost.roles.map((r) => (
                <li
                  key={r.role}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {r.role}
                    </p>
                    <p className="text-xs text-muted-foreground">{r.note}</p>
                  </div>
                  <p className="font-mono text-sm font-bold text-foreground">
                    {r.salary}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 rounded-2xl border border-primary/25 bg-primary/5 px-4 py-3.5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-primary">
                Full team · {OFFER.inHouse[region].label}
              </p>
              <p className="text-xl font-bold tracking-tight text-foreground">
                {cost.total}
              </p>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              <span>{cost.footnote}</span>
            </p>
          </div>

          {/* Managed vs hiring */}
          <div className="flex flex-col rounded-3xl border-2 border-primary bg-card p-7 shadow-2xl md:p-8 lg:col-span-2">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Handshake className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  The alternative
                </p>
                <h3 className="text-lg font-bold text-foreground">
                  {OFFER.managedVsHire.title}
                </h3>
              </div>
            </div>

            <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
              {OFFER.managedVsHire.body}
            </p>

            <ul className="mb-7 space-y-2.5">
              {OFFER.managedVsHire.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="leading-relaxed text-foreground">{p}</span>
                </li>
              ))}
            </ul>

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
        </div>
      </div>
    </section>
  );
};
