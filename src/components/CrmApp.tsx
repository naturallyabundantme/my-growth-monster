import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Check, ArrowRight, Sparkles } from "lucide-react";

export const CrmApp = () => {
  return (
    <section
      id="saas"
      className="py-16 md:py-24 relative bg-secondary/5 border-b border-border/40"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
            All-In-One CRM App
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
            Cancel 14+ subscriptions and scale faster with our integrated Sales
            & Marketing CRM.
          </p>
          <Button
            variant="link"
            className="p-0 h-auto text-primary font-bold hover:no-underline group"
            asChild
          >
            <a href="https://growthmonster.app">
              Learn more{" "}
              <ArrowRight className="w-4 h-4 ml-1 inline-block group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Professional Plan */}
          <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-6">
              <h3 className="text-2xl font-bold mb-2">Professional</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Perfect for agents getting started. Full feature access.
              </p>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-extrabold text-foreground">
                  $167
                </span>
                <span className="text-muted-foreground font-medium">
                  / month
                </span>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-6">
              <ul className="space-y-3">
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
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <div className="p-6 pt-0 mt-auto">
              <Button
                className="w-full rounded-full font-bold group"
                variant="outline"
                asChild
              >
                <a href="https://link.growthmonster.app/payment-link/6a026303c58f48c13d666a40">
                  Sign Up - 30 Day Free Trial{" "}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </Card>

          {/* Expert Plan */}
          <Card className="relative bg-card border-primary shadow-2xl flex flex-col h-full transform md:-translate-y-4 hover:shadow-primary/20 transition-all duration-300">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground font-bold px-6 py-1.5 rounded-full text-sm tracking-wide shadow-md uppercase flex items-center gap-1.5 whitespace-nowrap">
              <Sparkles className="w-4 h-4" /> Most Popular
            </div>
            <CardHeader className="pb-6 pt-8">
              <h3 className="text-2xl font-bold mb-2">Expert</h3>
              <p className="text-sm text-muted-foreground mb-4">
                For established teams and high-volume growth.
              </p>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-extrabold text-foreground">
                  $197
                </span>
                <span className="text-muted-foreground font-medium">
                  / month
                </span>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-6">
              <ul className="space-y-3">
                {[
                  "Everything in Professional +",
                  "Unlimited Contacts & Users",
                  "Priority Support",
                  "Lowest Pay-Per-Use Rates",
                  "Success Consultant Access",
                  "Marketing & Sales SOPs",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-foreground/90 font-medium"
                  >
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <div className="p-6 pt-0 mt-auto">
              <Button
                className="w-full rounded-full font-bold shadow-lg shadow-primary/20 group text-base py-6"
                asChild
              >
                <a href="https://link.growthmonster.app/payment-link/684a5a324ad9c93891a6a89d">
                  Sign Up - 30 Day Free Trial{" "}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </Card>
        </div>

        <div className="mt-16 text-center max-w-2xl mx-auto bg-card/50 border border-border/50 rounded-2xl p-8 backdrop-blur-sm shadow-sm">
          <h4 className="text-xl font-bold mb-3 text-foreground">
            Just Starting Out?
          </h4>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Our Intro Plans are perfect for newbies & beginners. They are
            cheap—too cheap to come with support—but perfect for testing our
            all-in-one CRM automation software.
          </p>
          <Button
            variant="outline"
            className="rounded-full font-semibold border-primary/20 hover:bg-primary/10 hover:text-primary"
            asChild
          >
            <a href="https://crm.mygrowth.monster/intro-pricing-optin">
              Check Out Intro Plans
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
