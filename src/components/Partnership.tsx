import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Target,
  MessageSquare,
  Mail,
  Bot,
  Receipt,
  Percent,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export const Partnership = () => {
  return (
    <section
      id="partnership"
      className="py-16 md:py-24 relative bg-secondary/5 border-b border-border/40"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
            Our Performance Partnership Offer
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Designed for ambitious businesses ready for serious, results-driven
            growth. We only win when you win.
          </p>
        </div>

        <Card className="bg-card/60 backdrop-blur-xl border-primary/20 shadow-2xl overflow-hidden">
          <div className="bg-secondary text-secondary-foreground p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Results-Based Growth Partnership
            </h3>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-5xl font-extrabold text-primary">%</span>
              <span className="text-lg font-medium text-secondary-foreground/80 text-left leading-tight">
                per sale
                <br />
                generated
              </span>
            </div>
            <p className="text-secondary-foreground/70 max-w-xl mx-auto">
              Achieve significant revenue growth together (e.g., +$100k/month
              target)
            </p>
          </div>
          <CardContent className="p-8 md:p-12">
            <div className="mb-12 bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Percent className="w-5 h-5 text-primary" /> Why Pay-Per-Sale?
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Simple:{" "}
                <strong className="text-foreground">
                  Our success is directly tied to yours.
                </strong>{" "}
                This performance model ensures we are 100% focused on delivering
                high-quality leads that convert into actual revenue for your
                business. It aligns our goals and fosters a true, long-term
                partnership built on tangible results.
              </p>
            </div>

            <h4 className="text-xl font-bold mb-8">
              What's Included in the Partnership:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h5 className="font-bold mb-2">
                    High-Converting META Ad Campaigns
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Full strategy, setup, management, creative, targeting, pixel
                    implementation, and ongoing optimisation to drive qualified
                    leads.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h5 className="font-bold mb-2">Automated SMS Follow-Up</h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Instant engagement &amp; nurturing sequences, monthly
                    re-activation campaigns, optimisation, and reporting to
                    maximize lead conversion.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h5 className="font-bold mb-2">Strategic Email Nurturing</h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Compelling follow-up sequences, campaign creation, list
                    management, optimisation, and performance reporting to build
                    relationships and drive sales.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h5 className="font-bold mb-2">
                    Automation &amp; System Management
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Implementation and management of CRM workflows, AI tools,
                    and integrations for efficient lead handling and time
                    savings.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 md:col-span-2 bg-muted/50 p-6 rounded-xl border border-border/50">
                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                  <Receipt className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <h5 className="font-bold mb-2">
                    Transparency on Additional Costs
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    You directly cover your ad spend (paid to META) and usage
                    costs for essential marketing tools (CRM, SMS/Email, AI,
                    etc). We help optimise these for maximum efficiency – no
                    hidden markups.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 rounded-xl bg-primary/10 border border-primary/20 text-center flex flex-col items-center justify-center gap-2">
              <div className="inline-flex items-center justify-center px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-primary/20 text-primary">
                Only for Qualified Businesses
              </div>
              <p className="text-sm font-medium text-foreground">
                Generating $100k+ a month with a proven offer and sales process.
              </p>
            </div>

            <div className="mt-12 text-center">
              <Button
                size="lg"
                className="rounded-full text-base px-10 py-7 shadow-xl shadow-primary/20 hover:shadow-primary/30 font-bold group h-auto whitespace-normal"
                asChild
              >
                <a href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu">
                  Start Your Performance Partnership{" "}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform inline-block" />
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
