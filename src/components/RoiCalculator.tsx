import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import {
  Users,
  Target,
  CheckSquare,
  DollarSign,
  TrendingUp as TrendingUpIcon,
  CheckCircle2,
} from "lucide-react";

export const RoiCalculator = () => {
  const [visitors, setVisitors] = useState(5000);
  const [conversionRate, setConversionRate] = useState(2);
  const [closeRate, setCloseRate] = useState(20);
  const [customerValue, setCustomerValue] = useState(1500);

  const currentLeads = Math.round(visitors * (conversionRate / 100));
  const currentCustomers = Math.round(currentLeads * (closeRate / 100));
  const currentRevenue = currentCustomers * customerValue;

  // Growth Monster Projected Improvements
  const projectedVisitors = Math.round(visitors * 1.3); // +30% traffic
  const projectedConversionRate = conversionRate * 1.5; // +50% conversion
  const projectedCloseRate = closeRate * 1.2; // +20% close rate

  const projectedLeads = Math.round(
    projectedVisitors * (projectedConversionRate / 100),
  );
  const projectedCustomers = Math.round(
    projectedLeads * (projectedCloseRate / 100),
  );
  const projectedRevenue = projectedCustomers * customerValue;

  const additionalRevenue = projectedRevenue - currentRevenue;

  return (
    <section
      id="roi-calculator"
      className="py-16 md:py-24 relative bg-background border-y border-border/40"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">
            Calculate Your Growth Potential
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how small improvements in your funnel can lead to massive
            revenue growth with our structured methodology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-8 bg-card/30 backdrop-blur-sm border border-border/50 p-8 rounded-3xl shadow-sm">
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" /> Monthly Website
                  Visitors
                </label>
                <span className="font-bold text-primary">
                  {visitors.toLocaleString()}
                </span>
              </div>
              <Slider
                value={[visitors]}
                onValueChange={(val) => setVisitors(val[0])}
                max={50000}
                step={500}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Target className="w-4 h-4 text-primary" /> Lead Conversion
                  Rate (%)
                </label>
                <span className="font-bold text-primary">
                  {conversionRate}%
                </span>
              </div>
              <Slider
                value={[conversionRate]}
                onValueChange={(val) => setConversionRate(val[0])}
                max={15}
                step={0.5}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-primary" /> Lead to Close
                  Rate (%)
                </label>
                <span className="font-bold text-primary">{closeRate}%</span>
              </div>
              <Slider
                value={[closeRate]}
                onValueChange={(val) => setCloseRate(val[0])}
                max={50}
                step={1}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-primary" /> Average
                  Customer Value ($)
                </label>
                <span className="font-bold text-primary">
                  ${customerValue.toLocaleString()}
                </span>
              </div>
              <Slider
                value={[customerValue]}
                onValueChange={(val) => setCustomerValue(val[0])}
                max={10000}
                step={100}
                className="w-full"
              />
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="bg-secondary text-secondary-foreground border-none shadow-xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-xl flex items-center gap-2">
                  <TrendingUpIcon className="w-5 h-5 text-primary" /> Projected
                  Monthly Revenue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl md:text-5xl font-extrabold text-primary mb-2">
                  ${projectedRevenue.toLocaleString()}
                </div>
                <p className="text-secondary-foreground/80 text-sm">
                  vs. current ${currentRevenue.toLocaleString()}
                </p>

                <div className="mt-6 pt-6 border-t border-secondary-foreground/10 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-secondary-foreground/80">
                      Additional Monthly Revenue
                    </span>
                    <span className="font-bold text-emerald-400">
                      +${additionalRevenue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-secondary-foreground/80">
                      Projected Monthly Leads
                    </span>
                    <span className="font-bold">
                      {projectedLeads}{" "}
                      <span className="text-xs font-normal opacity-70">
                        (was {currentLeads})
                      </span>
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-secondary-foreground/80">
                      Projected New Customers
                    </span>
                    <span className="font-bold">
                      {projectedCustomers}{" "}
                      <span className="text-xs font-normal opacity-70">
                        (was {currentCustomers})
                      </span>
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="text-center text-sm text-muted-foreground px-4">
              *Projections are estimates based on average industry improvements
              seen with our structured methodology.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
