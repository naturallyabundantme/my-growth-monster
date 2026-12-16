import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Target, Settings, Check, ArrowRight, Sparkles } from "lucide-react";

export const IntegratedPackages = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      {/* Starter */}
      <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-6">
          <h3 className="text-2xl font-bold mb-2">Starter Integrated</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-extrabold text-primary">$647</span>
            <span className="text-muted-foreground font-medium">
              AUD / month
            </span>
          </div>
          <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
            + $27/mo Gm App Subscription <br /> &amp; 10% of Ad Spend
            Performance Alignment
          </p>
          <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 w-fit">
            Save $67/month! (vs. separate)
          </div>
          <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
            Businesses new to ads &amp; automation, needing a foundational lead
            capture &amp; follow-up system.
          </p>
        </CardHeader>
        <CardContent className="flex-grow space-y-6">
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" /> Lead Gen:
            </h4>
            <ul className="space-y-2.5">
              {[
                "1 Core Lead Generation Campaign",
                "Ad Spend Management (Up to $1,500/mo)",
                "Local Audience Targeting Setup",
                "Ad Copy & Basic Creative (1 Set)",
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
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <Settings className="w-4 h-4 text-primary" /> Automations:
            </h4>
            <ul className="space-y-2.5">
              {[
                "CRM Basic Setup (up to 1,500 contacts)",
                "1 Core Workflow (e.g., Lead Intake & Follow-up)",
                "Appointment Booking Automations",
                "10-Week Nurturing Automation",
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
          </div>
        </CardContent>
        <div className="p-6 pt-0 mt-auto">
          <Button
            className="w-full rounded-full font-bold group"
            variant="outline"
            asChild
          >
            <a href="https://link.growthmonster.app/payment-link/6a0671441d5a394a682e4b34">
              Get Starter Integrated{" "}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </Card>

      {/* Professional (Most Popular) */}
      <Card className="relative bg-card border-primary shadow-2xl flex flex-col h-full transform lg:-translate-y-4 hover:shadow-primary/20 transition-all duration-300">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground font-bold px-6 py-1.5 rounded-full text-sm tracking-wide shadow-md uppercase flex items-center gap-1.5 whitespace-nowrap">
          <Sparkles className="w-4 h-4" /> Most Popular
        </div>
        <CardHeader className="pb-6 pt-8">
          <h3 className="text-2xl font-bold mb-2">Professional Integrated</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-extrabold text-primary">$1697</span>
            <span className="text-muted-foreground font-medium">
              AUD / month
            </span>
          </div>
          <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
            + $167/mo Gm App Subscription <br /> &amp; 12% of Ad Spend
            Performance Alignment
          </p>
          <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 w-fit">
            Save $153/month! (vs. separate)
          </div>
          <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
            Growing businesses ready to scale leads, implement retargeting, and
            automate nurturing.
          </p>
        </CardHeader>
        <CardContent className="flex-grow space-y-6">
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" /> Lead Gen:
            </h4>
            <ul className="space-y-2.5">
              {[
                "Up to 3 Campaigns (Leads, Traffic, Retargeting)",
                "Ad Spend Management (Up to $5,000/mo)",
                "A/B Testing (Copy & Creative)",
                "Retargeting & Lookalike Audiences",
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
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <Settings className="w-4 h-4 text-primary" /> Automations:
            </h4>
            <ul className="space-y-2.5">
              {[
                "Full CRM Setup & Management (up to 5,000 contacts)",
                "Sales Pipeline Optimisation",
                "Automated Nurture Sequences (Email & SMS)",
                "Appointment Booking System Integration",
                "Client Onboarding Automation Setup",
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
          </div>
        </CardContent>
        <div className="p-6 pt-0 mt-auto">
          <Button
            className="w-full rounded-full font-bold shadow-lg shadow-primary/20 group text-base py-6"
            asChild
          >
            <a href="https://link.growthmonster.app/payment-link/6a0671441d5a394a682e4b34">
              Get Professional Integrated{" "}
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </Card>

      {/* Expert */}
      <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-6">
          <h3 className="text-2xl font-bold mb-2">Expert Integrated</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-extrabold text-primary">$3797</span>
            <span className="text-muted-foreground font-medium">
              AUD / month
            </span>
          </div>
          <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
            + $197/mo Gm App Subscription <br /> &amp; 15% of Ad Spend
            Performance Alignment
          </p>
          <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 w-fit">
            Save $353/month! (vs. separate)
          </div>
          <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
            Established businesses seeking maximum ROI through advanced,
            full-funnel advertising and automation.
          </p>
        </CardHeader>
        <CardContent className="flex-grow space-y-6">
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" /> Lead Gen:
            </h4>
            <ul className="space-y-2.5">
              {[
                "Multiple Campaigns & Full Funnel Strategy",
                "Ad Spend Management ($5,000+/mo)",
                "Advanced Split & Multivariate Testing",
                "Custom Audience Layering & DCO",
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
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <Settings className="w-4 h-4 text-primary" /> Automations:
            </h4>
            <ul className="space-y-2.5">
              {[
                "Advanced Management (up to 10,000 contacts)",
                "Advanced Workflow Automation",
                "Lead Scoring & Qualification Systems",
                "Custom Reporting Dashboards",
                "Quote/Proposal Automation",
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
          </div>
        </CardContent>
        <div className="p-6 pt-0 mt-auto">
          <Button
            className="w-full rounded-full font-bold group"
            variant="outline"
            asChild
          >
            <a href="https://link.growthmonster.app/payment-link/6a0671441d5a394a682e4b34">
              Get Expert Integrated{" "}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </Card>
    </div>
  );
};
