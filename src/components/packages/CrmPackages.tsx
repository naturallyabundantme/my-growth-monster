import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Settings, Check, ArrowRight } from "lucide-react";

const bookingLink =
  "https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu";

export const CrmPackages = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-6">
          <h3 className="text-2xl font-bold mb-2">Starter Automation</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-extrabold text-foreground">
              $297
            </span>
            <span className="text-muted-foreground font-medium">
              AUD / month
            </span>
          </div>
          <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
            + $27/mo Gm App Subscription
          </p>
          <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
            Foundational lead capture & follow-up system for your business.
          </p>
        </CardHeader>
        <CardContent className="flex-grow space-y-6">
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <Settings className="w-4 h-4 text-primary" /> Automations:
            </h4>
            <ul className="space-y-2.5">
              {[
                "CRM Basic Setup (up to 2,500 contacts)",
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
            <a href={bookingLink}>
              Get Starter{" "}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </Card>

      {/* CRM Professional */}
      <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-6">
          <h3 className="text-2xl font-bold mb-2">Professional Automation</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-extrabold text-foreground">
              $497
            </span>
            <span className="text-muted-foreground font-medium">
              AUD / month
            </span>
          </div>
          <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
            + $167/mo Gm App Subscription
          </p>
          <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
            Advanced pipeline optimization and automated nurturing sequences.
          </p>
        </CardHeader>
        <CardContent className="flex-grow space-y-6">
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
            <a href={bookingLink}>
              Get Professional{" "}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </Card>

      {/* CRM Expert */}
      <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-6">
          <h3 className="text-2xl font-bold mb-2">Expert Automation</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-extrabold text-foreground">
              $997
            </span>
            <span className="text-muted-foreground font-medium">
              AUD / month
            </span>
          </div>
          <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
            + $197/mo Gm App Subscription
          </p>
          <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
            Advanced automation, lead scoring, and custom reporting dashboards.
          </p>
        </CardHeader>
        <CardContent className="flex-grow space-y-6">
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
            <a href={bookingLink}>
              Get Expert{" "}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </Card>
    </div>
  );
};
