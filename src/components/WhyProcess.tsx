import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ClipboardList, Activity, CheckCircle2, Settings } from "lucide-react";

export const WhyProcess = () => {
  return (
    <section className="py-16 md:py-24 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">
            Why Our Structured Process Delivers
          </h2>
          <p className="text-xl text-muted-foreground">
            It's not magic, it's methodology. Here's how our system benefits
            you:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="bg-card/30 backdrop-blur-sm border-border/50 shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <CardContent className="pt-8 pb-8 px-6 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                <ClipboardList className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                Clarity & Transparency
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Know exactly what steps are being taken, why, and what to expect
                at each stage. No black boxes.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/30 backdrop-blur-sm border-border/50 shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <CardContent className="pt-8 pb-8 px-6 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                <Activity className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                Data-Driven Decisions
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Every strategic choice, from targeting to scaling, is based on
                research, testing, and performance data, not just gut feelings.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/30 backdrop-blur-sm border-border/50 shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <CardContent className="pt-8 pb-8 px-6 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                Reduced Risk
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Our systematic approach minimises wasted ad spend and leads to
                more consistent, predictable lead flow and results over time.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/30 backdrop-blur-sm border-border/50 shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <CardContent className="pt-8 pb-8 px-6 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                <Settings className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                System Building
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We don't just run ads; we build integrated advertising, CRM, and
                automation systems designed for long-term growth.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
