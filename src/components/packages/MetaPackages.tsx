import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Target, Check, ArrowRight } from "lucide-react";

const bookingLink =
  "https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu";

export const MetaPackages = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      {/* Meta Starter */}
      <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-6">
          <h3 className="text-2xl font-bold mb-2">Starter Meta Ads</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-extrabold text-foreground">
              $417
            </span>
            <span className="text-muted-foreground font-medium">
              AUD / month
            </span>
          </div>
          <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
            &amp; 10% of Ad Spend Performance Alignment
          </p>
          <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
            Core lead generation campaigns for businesses new to paid ads.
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
        </CardContent>
        <div className="p-6 pt-0 mt-auto">
          <Button
            className="w-full rounded-full font-bold group"
            variant="outline"
            asChild
          >
            <a href={bookingLink}>
              Get Starter Meta Ads{" "}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </Card>

      {/* Meta Professional */}
      <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-6">
          <h3 className="text-2xl font-bold mb-2">Professional Meta Ads</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-extrabold text-foreground">
              $1353
            </span>
            <span className="text-muted-foreground font-medium">
              AUD / month
            </span>
          </div>
          <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
            &amp; 12% of Ad Spend Performance Alignment
          </p>
          <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
            Scale your leads with retargeting and comprehensive A/B testing.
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
              Get Professional Meta Ads{" "}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </Card>

      {/* Meta Expert */}
      <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-6">
          <h3 className="text-2xl font-bold mb-2">Expert Meta Ads</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-extrabold text-foreground">
              $3153
            </span>
            <span className="text-muted-foreground font-medium">
              AUD / month
            </span>
          </div>
          <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
            &amp; 15% of Ad Spend Performance Alignment
          </p>
          <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
            Full funnel strategy, custom audience layering, and max ROI.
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
        </CardContent>
        <div className="p-6 pt-0 mt-auto">
          <Button
            className="w-full rounded-full font-bold group"
            variant="outline"
            asChild
          >
            <a href={bookingLink}>
              Get Expert Meta Ads{" "}
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </Card>
    </div>
  );
};
