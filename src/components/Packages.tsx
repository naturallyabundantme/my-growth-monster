import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Receipt,
  Activity,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { IntegratedPackages } from "@/components/packages/IntegratedPackages";
import { CrmPackages } from "@/components/packages/CrmPackages";
import { MetaPackages } from "@/components/packages/MetaPackages";

export const Packages = () => {
  const [activeTab, setActiveTab] = useState("integrated");

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#packages-")) {
        const tab = hash.replace("#packages-", "");
        if (["meta", "crm", "integrated"].includes(tab)) {
          setActiveTab(tab);
          setTimeout(() => {
            const element = document.getElementById("packages");
            if (element) {
              const y =
                element.getBoundingClientRect().top + window.scrollY - 80;
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }, 100);
        }
      }
    };

    window.addEventListener("hashchange", handleHash);
    handleHash();
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  return (
    <section
      id="packages"
      className="py-16 md:py-24 relative bg-background border-b border-border/40 scroll-mt-16"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
            Growth Packages
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose standalone services or combine them for maximum impact and
            savings with our Integrated Packages.
          </p>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={(val) => {
            setActiveTab(val);
            window.history.pushState(null, "", `#packages-${val}`);
          }}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-16 h-auto p-1.5 bg-muted/50 rounded-2xl md:rounded-full border border-border/50 gap-2 md:gap-0">
            <TabsTrigger
              value="crm"
              className="py-3.5 text-base md:rounded-full rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              Automations
            </TabsTrigger>
            <TabsTrigger
              value="meta"
              className="py-3.5 text-base md:rounded-full rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              Lead Gen
            </TabsTrigger>
            <TabsTrigger
              value="integrated"
              className="py-3.5 text-base md:rounded-full rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Integrated (Best Value)
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="integrated"
            className="mt-0 focus-visible:outline-none focus-visible:ring-0"
          >
            <IntegratedPackages />
          </TabsContent>

          <TabsContent
            value="crm"
            className="mt-0 focus-visible:outline-none focus-visible:ring-0"
          >
            <CrmPackages />
          </TabsContent>

          <TabsContent
            value="meta"
            className="mt-0 focus-visible:outline-none focus-visible:ring-0"
          >
            <MetaPackages />
          </TabsContent>
        </Tabs>

        {/* Additional Info Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              <Receipt className="w-3.5 h-3.5" /> Additional Costs & Consumables
            </div>
            <h3 className="text-2xl font-bold">Transparent Usage Billing</h3>
            <p className="text-muted-foreground leading-relaxed">
              Packages do not include Ad Spend or Consumables. Consumables
              include usage-based billing for business phone numbers, SMS,
              emails, AI usage, premium workflows, and other related services.
            </p>
            <Button
              variant="link"
              className="p-0 h-auto text-primary font-bold hover:no-underline group"
              asChild
            >
              <a href="https://go.mygrowth.monster/payperuse">
                View our Pay Per Use current rates{" "}
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>

          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              <Activity className="w-3.5 h-3.5" /> Setup Investment & Timeline
            </div>
            <h3 className="text-2xl font-bold">Built for Long-Term Success</h3>
            <p className="text-muted-foreground leading-relaxed">
              No additional charge for a setup, just pay your first month and we
              will use the first 1-2 months to setup your campaign and CRM
              account. Setup generally takes between 4-8 weeks.
            </p>
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>Full CRM & Ad Account Integration Included</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
