import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Check, ArrowRight, ArrowDown } from "lucide-react";

export const Consulting = () => {
  return (
    <section
      id="consulting"
      className="py-16 md:py-24 relative bg-background border-b border-border/40"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            Built For You - Consulting Services
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
            Choose Your Engineering Level
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A 112-Day Protocol to install Data-Driven Systems, Qualified Lead
            Gen, and Predictable Sales. We build the Core 5 ecosystem with you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] gap-6 lg:gap-2 items-stretch">
          {/* Stage 1: Strategy Session */}
          <Card className="relative flex flex-col bg-card border border-border overflow-hidden">
            <div className="w-full py-2 bg-blue-600/10 text-blue-500 text-center text-xs font-bold uppercase tracking-widest border-b border-blue-600/20">
              Stage 1 — Strategy Session
            </div>
            <CardHeader className="pb-6">
              <h3 className="text-2xl font-bold mb-2">Strategy Session</h3>
              <p className="text-muted-foreground">
                Strategy session & Core 5 90-day roadmap.
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">
                  From $1,997
                </span>
                <span className="text-sm text-muted-foreground">
                  / session (One Time)
                </span>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-6">
              <Button
                className="w-full h-auto py-4 bg-secondary text-secondary-foreground hover:bg-secondary/80 font-bold whitespace-normal"
                asChild
              >
                <a href="https://link.growthmonster.app/widget/survey/dz2n4vyUJqudJy4sFiGT">
                  Inquire For Session
                </a>
              </Button>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span>
                    <strong>120-Minute Intensive:</strong> 1-on-1 Meet Strategy
                    Session (value $1,997).
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span>
                    <strong>System Audit:</strong> Identify bottlenecks (value
                    $27,500).
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span>
                    <strong>Roadmap Creation:</strong> Map out Core 5 90 Day
                    Growth Plan. 10 Day Turn Around (value $240,000).
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span>
                    <strong>90 Days Ongoing Implementation Support</strong>{" "}
                    ($5,500 value).
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Connector 1→2 */}
          <div className="flex items-center justify-center py-2 lg:py-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/5 border border-primary/20">
              <ArrowRight className="hidden lg:block w-5 h-5 text-primary/50" />
              <ArrowDown className="lg:hidden w-5 h-5 text-primary/50" />
            </div>
          </div>

          {/* Stage 2: The Protocol (Recommended) */}
          <Card className="relative flex flex-col bg-secondary border-2 border-primary overflow-hidden lg:scale-105 z-10 shadow-2xl">
            <div className="w-full py-2 bg-primary text-primary-foreground text-center text-xs font-bold uppercase tracking-widest">
              Stage 2 — The Protocol
            </div>
            <CardHeader className="pb-6">
              <h3 className="text-2xl font-bold text-primary mb-2">
                Growth Consultancy
              </h3>
              <p className="text-secondary-foreground/80">
                Work with us closely to implement the roadmap.
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-secondary-foreground">
                  From $9,997
                </span>
                <span className="text-sm text-secondary-foreground/60">
                  / cycle (All Inclusive)
                </span>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-6">
              <Button
                className="w-full h-auto py-4 bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-[0_0_20px_hsla(var(--primary),0.3)] whitespace-normal"
                asChild
              >
                <a href="https://link.growthmonster.app/widget/survey/Mm9moVYQYNsTlBSpGbtK">
                  Apply To See Investment
                </a>
              </Button>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-secondary-foreground">
                  <span className="w-5 text-center font-bold text-primary text-lg leading-none">
                    +
                  </span>
                  <span>
                    <strong>Includes 12 Mo Software:</strong> All-in-one growth
                    CRM ($1,970 value).
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-secondary-foreground">
                  <span className="w-5 text-center font-bold text-primary text-lg leading-none">
                    +
                  </span>
                  <span>
                    <strong>90-Min Weekly Coaching:</strong> Done-With-You Build
                    ($26,400 value).
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-secondary-foreground">
                  <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span>
                    <strong>Core 5 Implementation:</strong> Strategy, Marketing,
                    Sales, Technology, Culture (Priceless).
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-secondary-foreground">
                  <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span>
                    <strong>Growth Guarantee:</strong> Risk is on us.
                  </span>
                </li>
              </ul>
              <p className="text-[10px] text-primary uppercase font-bold tracking-tighter mt-6 text-center">
                Application & Growth Strategy Roadmap Session Required.
              </p>
            </CardContent>
          </Card>

          {/* Connector 2→3 */}
          <div className="flex items-center justify-center py-2 lg:py-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/5 border border-primary/20">
              <ArrowRight className="hidden lg:block w-5 h-5 text-primary/50" />
              <ArrowDown className="lg:hidden w-5 h-5 text-primary/50" />
            </div>
          </div>

          {/* Stage 3: Software & Support Portal */}
          <Card className="relative flex flex-col bg-card border border-border overflow-hidden">
            <div className="w-full py-2 bg-muted text-muted-foreground text-center text-xs font-bold uppercase tracking-widest border-b border-border">
              Stage 3 — Software & Support Portal
            </div>
            <CardHeader className="pb-6">
              <h3 className="text-2xl font-bold mb-2">Software & Portal</h3>
              <p className="text-muted-foreground">Get full ongoing support.</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">
                  Less than $6
                </span>
                <span className="text-sm text-muted-foreground">
                  / day (Billed Annually)
                </span>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-6">
              <Button
                className="w-full h-12 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground font-bold"
                variant="outline"
                asChild
              >
                <a href="https://link.growthmonster.app/widget/survey/WPLmCyAFgKmwDnkQRqje">
                  Get The Foundation
                </a>
              </Button>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span>
                    <strong>Growth Monster Software:</strong> All-in-one CRM &
                    Funnels (value $1,970).
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span>
                    <strong>Learning Hub:</strong> Full strategy library (value
                    $1,970).
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span>
                    <strong>Support Portal:</strong> Get help, ask any questions
                    ($5,500) value.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm opacity-50">
                  <span className="w-5 text-center font-bold">✕</span>
                  <span>No Live Consulting</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
