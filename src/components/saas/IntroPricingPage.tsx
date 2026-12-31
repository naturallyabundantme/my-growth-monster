import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Check, ArrowRight, CalendarCheck } from "lucide-react";
import { SIGNUP_LINK, WAVING_MONSTER, FEATURES, FAQS } from "./data";

const INTRO_PLANS_LINK = "/intro-pricing";
const TESTER_PLAN_LINK =
  "https://link.growthmonster.app/payment-link/6a03ea238c3f15f97515adc4";
const STARTER_PLAN_LINK =
  "https://link.growthmonster.app/payment-link/6a46d564d6425bc946847ad4";
const PAY_PER_USE_LINK = "https://go.mygrowth.monster/payperuse";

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

/* Starter tier inclusions and limits are still being confirmed, so the cards
   show price only — no invented user/contact limits, annual plans or value
   stacks. */
const INTRO_PLANS = [
  {
    name: "Starter A$7",
    tagline: "Just testing the waters",
    price: "A$7",
    popular: false,
    link: TESTER_PLAN_LINK,
    features: [
      "Entry-level Growth Monster software",
      "Inclusions confirmed at sign-up",
      "*Pay-per-use email, SMS, AI etc. billed separately",
      "Free Growth Portal: training, templates & SOPs",
    ],
  },
  {
    name: "Starter A$27",
    tagline: "Ready to start building",
    price: "A$27",
    popular: true,
    link: STARTER_PLAN_LINK,
    features: [
      "Entry-level Growth Monster software",
      "Inclusions confirmed at sign-up",
      "*Pay-per-use email, SMS, AI etc. billed separately",
      "Free Growth Portal: training, templates & SOPs",
    ],
  },
];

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
            ["Pricing", "#intro-pricing"],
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
            <a href={INTRO_PLANS_LINK}>See plans</a>
          </Button>
        </div>
      </div>
    </header>

    <main id="intro-pricing" className="flex-1 py-20">
      <div className="container max-w-5xl px-4">
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Intro{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text italic text-transparent">
              Plans
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
            Perfect for when you are just testing or starting out. And yes, we
            provide support even on our Intro plans!
          </p>
        </div>

        {/* Plan Cards */}
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {INTRO_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={
                plan.popular
                  ? "relative flex flex-col rounded-2xl border-2 border-primary bg-card shadow-2xl shadow-primary/10"
                  : "relative flex flex-col rounded-2xl border-2 border-border/50 bg-card shadow-sm transition-all hover:shadow-lg"
              }
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                  Most Popular
                </div>
              )}
              <div className="flex flex-col space-y-1.5 p-8">
                <h3 className="text-2xl font-bold tracking-tight text-foreground">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground">{plan.tagline}</p>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-black text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  No GST added
                </p>
              </div>
              <ul className="flex-1 space-y-3 px-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="p-8">
                <Button
                  asChild
                  variant={plan.popular ? "default" : "outline"}
                  className={
                    plan.popular
                      ? "w-full rounded-full py-6 font-bold shadow-lg shadow-primary/25"
                      : "w-full rounded-full border-primary/20 py-6 font-bold hover:bg-primary/10 hover:text-primary"
                  }
                >
                  <a href={plan.link}>Select Plan</a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Costs */}
        <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-primary/10 bg-muted/60 p-8">
          <h3 className="mb-2 text-2xl font-bold text-foreground">
            Additional Costs &amp; Consumables
          </h3>
          <h4 className="mb-4 text-lg font-semibold text-primary">
            Transparent Usage Billing
          </h4>
          <p className="mb-6 text-muted-foreground">
            Packages do not include Ad Spend or Consumables. Consumables include
            usage-based billing for business phone numbers, SMS, emails, AI
            usage, premium workflows, and other related services.
          </p>
          <Button
            asChild
            variant="outline"
            className="rounded-full border-primary font-bold text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <a href={PAY_PER_USE_LINK}>View our Pay Per Use current rates</a>
          </Button>
        </div>

        {/* Need More Power */}
        <div className="mx-auto mt-8 max-w-2xl text-center">
          <h3 className="mb-2 text-xl font-bold text-foreground">
            Need More Power?
          </h3>
          <p className="mb-6 text-muted-foreground">
            Need higher limits or account setup assistance? Check out our
            standard plans.
          </p>
          <Button
            asChild
            variant="outline"
            className="rounded-full font-semibold"
          >
            <a href="/saas#pricing">View Standard Plans</a>
          </Button>
        </div>
      </div>
    </main>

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
                </div>
                <h3 className="text-xl font-bold tracking-tight">{f.title}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section id="faq" className="py-24 lg:py-32">
      <div className="container mx-auto max-w-4xl px-4">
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
              <AccordionTrigger className="text-left text-base font-semibold hover:text-primary">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>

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
                <a href="#intro-pricing" className="hover:text-primary">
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
        <ArrowRight className="ml-1 h-5 w-5" />
      </a>
    </Button>
  </div>
);

export default SaaSPage;
