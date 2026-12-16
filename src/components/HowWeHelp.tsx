import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import {
  LEAD_GEN_OFFER_URL,
  AUTOMATION_OFFER_URL,
  REAL_ESTATE_LEADS_URL,
  MANAGED_AGENTS_URL,
  MEMBERSHIP_URL,
} from "@/lib/utm";

export const HowWeHelp = () => {
  return (
    <section
      id="how-we-help"
      className="py-16 md:py-24 relative bg-secondary/5 border-b border-border/40 scroll-mt-24"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            How We Help You Grow
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We meet you where you are. Choose the level of support that fits
            your current business stage and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="bg-card/50 border-border/50 flex flex-col h-full hover:border-primary/20 transition-all">
            <CardHeader>
              <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
                FREE
              </div>
              <CardTitle className="text-2xl">Value First</CardTitle>
              <p className="text-sm text-muted-foreground">
                Start your growth journey with zero risk.
              </p>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />{" "}
                  <a
                    href="/growth-plan"
                    className="hover:text-primary transition-colors"
                  >
                    Growth Plan
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />{" "}
                  <a
                    href="/growth-audit"
                    className="hover:text-primary transition-colors"
                  >
                    Growth Audit
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />{" "}
                  <a
                    href="/ad-audit-optin"
                    className="hover:text-primary transition-colors"
                  >
                    Ad Performance Audit
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />{" "}
                  <a
                    href="/challenge-optin"
                    className="hover:text-primary transition-colors"
                  >
                    Client Growth Challenge
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />{" "}
                  <a
                    href="/roadmap-optin"
                    className="hover:text-primary transition-colors"
                  >
                    Growth Roadmap
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />{" "}
                  <a
                    href="https://portal.mygrowthmonster.com/communities/groups/naturally-abundant-me/home?invite=6ae2c2d02d2fc13b87ac3dba"
                    className="hover:text-primary transition-colors"
                  >
                    Personal Growth Portal
                  </a>
                </li>
              </ul>
              <Button className="w-full rounded-full" variant="outline" asChild>
                <a href="/challenge-optin">Get Started</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground flex flex-col h-full shadow-xl shadow-primary/20">
            <CardHeader>
              <div className="text-xs font-bold text-primary-foreground/80 uppercase tracking-widest mb-2">
                DWY
              </div>
              <CardTitle className="text-2xl">Done With You</CardTitle>
              <p className="text-sm text-primary-foreground/80">
                Powerful tools and expert guidance to build your machine.
              </p>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-2 text-sm text-primary-foreground/90 mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" />{" "}
                  <a
                    href="/saas"
                    className="hover:text-white transition-colors"
                  >
                    Growth Monster App
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" />{" "}
                  <a
                    href={MEMBERSHIP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Growth Membership
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" />{" "}
                  <a
                    href="/my-growth-monster"
                    className="hover:text-white transition-colors"
                  >
                    My Growth Monster
                  </a>
                </li>
              </ul>
              <div className="flex flex-col gap-3">
                <Button
                  className="w-full rounded-full bg-white text-primary hover:bg-white/90"
                  asChild
                >
                  <a href="/my-growth-monster">Get Started</a>
                </Button>
                <Button
                  className="w-full rounded-full bg-white/10 text-primary-foreground border border-white/20 hover:bg-white/20"
                  asChild
                >
                  <a href="https://go.mygrowth.monster/app">View Platform</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border/50 flex flex-col h-full hover:border-primary/20 transition-all">
            <CardHeader>
              <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
                DFY
              </div>
              <CardTitle className="text-2xl">Done For You</CardTitle>
              <p className="text-sm text-muted-foreground">
                We build and run the entire machine.
              </p>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />{" "}
                  <a
                    href={LEAD_GEN_OFFER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Lead Generation
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />{" "}
                  <a
                    href={AUTOMATION_OFFER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Growth System
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />{" "}
                  <a
                    href={MANAGED_AGENTS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Managed Agents
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />{" "}
                  <a
                    href={REAL_ESTATE_LEADS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Real Estate Pay Per Deal
                  </a>
                </li>
              </ul>
              <Button className="w-full rounded-full" variant="outline" asChild>
                <a
                  href={AUTOMATION_OFFER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Packages
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
