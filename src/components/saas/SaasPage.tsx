import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  CircleCheck,
  Star,
  PlayCircle,
  CalendarCheck,
} from "lucide-react";
import {
  SIGNUP_LINK,
  PRICING_LINK,
  INTRO_PLANS_LINK,
  WAVING_MONSTER,
  FEATURES,
  TESTIMONIALS,
  FAQS,
  ADDONS,
} from "./data";
import { Charity } from "@/components/Charity";

const SectionHeading = ({
  children,
  sub,
}: {
  children: ReactNode;
  sub?: string;
}) => (
  <div className="mb-16 text-center">
    <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
      {children}
    </h2>
    {sub && (
      <p className="mx-auto max-w-3xl text-lg text-muted-foreground">{sub}</p>
    )}
  </div>
);

const SaaSPage = () => (
  <div className="min-h-screen bg-background text-foreground">
    {/* Header */}
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <a href="/" className="flex items-center gap-2">
          <img
            src={WAVING_MONSTER}
            alt="Growth Monster Logo"
            className="h-12 w-12 object-contain drop-shadow-[0_0_12px_rgba(6,226,122,0.35)]"
          />
          <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-foreground">
            Growth<span className="text-primary">Monster</span>
          </span>
        </a>
        <nav
          aria-label="Main"
          className="hidden items-center justify-center gap-1 md:flex"
        >
          {[
            ["Features", "#features"],
            ["Pricing", "#pricing"],
            ["FAQ", "#faq"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/40 hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a
            href={SIGNUP_LINK}
            className="hidden px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            Log in
          </a>
          <Button
            asChild
            className="h-11 rounded-full px-6 font-bold shadow-lg shadow-primary/25"
          >
            <a href="#pricing">30 Days Free</a>
          </Button>
        </div>
      </div>
    </header>

    <main className="flex-1">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/40 pb-24 pt-16 lg:pb-40 lg:pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
                Tame Your Growth Monster
              </div>
              <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Cancel{" "}
                <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text italic text-transparent">
                  14+ Subscriptions
                </span>{" "}
                &amp; Scale Faster
              </h1>
              <p className="mb-8 text-xl leading-relaxed text-muted-foreground">
                Make your life a lot easier with our all-in-one integrated Sales
                &amp; Marketing CRM. No need to switch or zap between apps. Work
                smarter with Data, Automation &amp; AI all in one place.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button
                  asChild
                  className="h-16 rounded-full px-10 text-xl font-bold shadow-xl shadow-primary/25"
                >
                  <a href="#pricing">
                    30 Days Free
                    <ArrowRight className="ml-2 h-6 w-6" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-16 rounded-full border-2 px-10 text-xl font-bold border-border hover:bg-primary/10 hover:text-primary"
                >
                  <a href="#pricing">Sign Up Now</a>
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
                {[
                  "Credit Card Required",
                  "30-Day Free Trial",
                  "Cancel Anytime",
                ].map((t) => (
                  <div
                    key={t}
                    className="flex items-center gap-2 text-sm font-semibold text-muted-foreground"
                  >
                    <CircleCheck className="h-5 w-5 text-primary" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative lg:ml-auto">
              <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative rounded-2xl border border-border/50 bg-card p-4 shadow-2xl">
                <img
                  src={WAVING_MONSTER}
                  alt="Growth Monster Mascot"
                  className="mx-auto h-auto w-full max-w-md"
                />
                <div className="absolute -bottom-6 -left-6 rounded-xl border border-border/50 bg-background p-6 shadow-xl md:-left-12">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                      {[11, 12, 13, 14].map((seed) => (
                        <img
                          key={seed}
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`}
                          alt="User"
                          width={36}
                          height={36}
                          className="h-10 w-10 rounded-full border-2 border-background bg-muted"
                        />
                      ))}
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-tight text-primary">
                        Daily Business
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Growth Engine
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-border/40 bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {[
              { n: "23x", t: "More Likely to Acquire Customers" },
              { n: "6x", t: "More Likely to Retain Customers" },
              { n: "19x", t: "More Likely to be Profitable" },
            ].map((s) => (
              <div key={s.n} className="text-center">
                <div className="mb-2 text-4xl font-black text-primary">
                  {s.n}
                </div>
                <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  {s.t}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground/60">
            Data-Driven Growth for Modern Organisations
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-muted/40 py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <SectionHeading sub="Replace 14+ Business Software Subscriptions with GROWTH MONSTER. Everything you need to work smarter, not harder.">
            All-In-One Business{" "}
            <span className="italic text-primary">Growth</span> Features
          </SectionHeading>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <Card
                key={f.title}
                className="group relative cursor-pointer overflow-hidden border-none bg-card shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <CardContent className="flex flex-col space-y-1.5 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <f.icon className="h-6 w-6" />
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                      <PlayCircle className="h-4 w-4" />
                      <span>Watch demo</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">
                    {f.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {f.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <SectionHeading sub="Unleash your growth potential.">
            Growth <span className="text-primary">Monsters</span> Agree
          </SectionHeading>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="rounded-2xl border border-border/50 bg-card p-8 shadow-sm"
              >
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, s) => (
                    <Star
                      key={s}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="mb-6 text-lg italic text-foreground">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 1}`}
                    alt={t.name}
                    width={46}
                    height={46}
                    className="h-12 w-12 rounded-full border bg-muted"
                  />
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="border-y border-border/40 bg-muted/40 py-24 lg:py-32"
      >
        <div className="container mx-auto px-4">
          <SectionHeading sub="Choose the level of growth that fits your business. No hidden fees, no monster surprises.">
            Simple, Transparent <span className="text-primary">Pricing</span>
          </SectionHeading>
          <div className="mx-auto grid max-w-4xl grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            <div className="relative flex flex-col rounded-2xl border border-border/50 bg-card p-8 shadow-sm transition-all hover:shadow-lg">
              <h3 className="text-2xl font-bold text-foreground">
                Professional
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Perfect for agents getting started. Full feature access.
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-4xl font-black text-foreground">
                  $167
                </span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-sm font-medium text-muted-foreground">
                or $1670/year
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {[
                  "10,000 Contacts & 10 Users",
                  "Online Bookings & Pipelines",
                  "Social Media Calendar",
                  "Website Builder",
                  "Nurture & Close Leads",
                  "Unlimited Websites & Automations",
                  "Account Setup Call (Value $997)",
                  "Learning Hub ($5,000 Value)",
                  "Support Portal ($997 Value)",
                  "Resource Library ($997 Value)",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant="outline"
                className="mt-8 w-full rounded-full border-primary/20 py-6 font-bold hover:bg-primary/10 hover:text-primary"
              >
                <a href={PRICING_LINK}>Sign Up - 30 Day Free Trial</a>
              </Button>
            </div>

            <div className="relative flex flex-col rounded-2xl border-2 border-primary bg-card p-8 shadow-2xl shadow-primary/10">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold text-foreground">Expert</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                For established teams and high-volume growth.
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-4xl font-black text-foreground">
                  $197
                </span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-sm font-medium text-muted-foreground">
                or $1970/year
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {[
                  "Everything in Professional +",
                  "Unlimited Contacts & Users",
                  "Priority Support",
                  "Lowest Pay-Per-Use Rates",
                  "Success Consultant Access",
                  "Marketing & Sales SOPs",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="mt-8 w-full rounded-full py-6 font-bold shadow-lg shadow-primary/25"
              >
                <a href={PRICING_LINK}>Sign Up - 30 Day Free Trial</a>
              </Button>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-border/50 bg-card p-8 text-center shadow-sm">
            <h3 className="text-xl font-bold text-foreground">
              Just Starting Out?
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
              Our{" "}
              <a
                href={INTRO_PLANS_LINK}
                className="font-semibold text-primary hover:underline"
              >
                Intro Plans
              </a>{" "}
              are perfect for newbies &amp; beginners. They are cheap, but
              perfect for testing our all-in-one CRM automation software. And
              yes, we provide support even on our Intro plans!
            </p>
            <Button
              asChild
              variant="outline"
              className="mt-6 rounded-full border-primary/20 px-6 font-semibold hover:bg-primary/10 hover:text-primary"
            >
              <a href={INTRO_PLANS_LINK}>Check Out Intro Plans</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Addons */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <SectionHeading sub="Our exciting addons are designed specially to help you grow your business working smarter with data, technology and systems.">
            Proven <span className="italic text-primary">Strategies</span> &amp;
            Systems
          </SectionHeading>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
            {ADDONS.map((c) => (
              <div
                key={c.title}
                className="flex flex-col rounded-2xl border border-border/50 bg-card p-8 shadow-sm transition-all hover:shadow-lg"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <c.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{c.title}</h3>
                <p className="mb-5 mt-1 text-sm font-semibold text-primary">
                  {c.tagline}
                </p>
                <ul className="flex-1 space-y-2.5">
                  {c.pros.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{p}</span>
                    </li>
                  ))}
                  {c.cons.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 font-bold text-destructive"
                      >
                        ✕
                      </span>
                      <span className="text-muted-foreground line-through decoration-destructive/60">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant="outline"
                  className="mt-6 w-full rounded-full border-primary/20 py-5 font-bold hover:bg-primary/10 hover:text-primary"
                >
                  <a href={SIGNUP_LINK}>Book A Chat Today</a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Charity Programme */}
      <Charity />

      {/* FAQ */}
      <section id="faq" className="border-y border-border/40 bg-muted/40 py-24">
        <div className="container mx-auto max-w-3xl px-4">
          <SectionHeading sub="Everything you need to know about taming your Growth Monster.">
            Frequently Asked{" "}
            <span className="italic text-primary">Questions</span>
          </SectionHeading>
          <Accordion type="single" collapsible className="w-full space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="rounded-xl border border-border/50 bg-card px-4"
              >
                <AccordionTrigger className="text-left font-semibold text-base hover:text-primary">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/70 p-10 text-center shadow-2xl shadow-primary/25 md:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-background/10 blur-2xl" />
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              Ready to Work Smarter with Data, AI &amp; Automations?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-lg text-primary-foreground/90">
              Unleash your daily business growth engine and reclaim your time.
              Start your 30-day free trial today.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              {["30 Days Free", "Sign Up Now"].map((label) => (
                <Button
                  key={label}
                  asChild
                  variant="outline"
                  className="h-14 rounded-full border-2 border-primary-foreground/40 bg-transparent px-10 text-lg font-bold text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  <a href="#pricing">{label}</a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>

    {/* Footer */}
    <footer className="border-t border-border/40 bg-muted/40 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <img
                src={WAVING_MONSTER}
                alt="Growth Monster Logo"
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-xl font-extrabold uppercase tracking-tight text-foreground">
                Growth<span className="text-primary">Monster</span>
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Tame your Growth Monster with multi-channel marketing automations.
              The all-in-one integrated Sales &amp; Marketing CRM for modern
              businesses.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-foreground">
              Product
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#features" className="hover:text-primary">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-primary">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          © 2026 Growth Monster. All rights reserved. Built with monster love.
        </div>
      </div>
    </footer>

    {/* Floating Book a Demo */}
    <Button
      asChild
      className="fixed bottom-6 left-6 z-40 hidden rounded-full shadow-2xl shadow-primary/30 lg:inline-flex"
    >
      <a href={SIGNUP_LINK}>
        <CalendarCheck className="mr-2 h-5 w-5" />
        Book a Demo
      </a>
    </Button>
  </div>
);

export default SaaSPage;
