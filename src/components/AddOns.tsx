import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Palette, Share2, Check, ArrowRight } from "lucide-react";

export const AddOns = () => (
  <section
    id="addons"
    className="py-16 md:py-24 relative bg-secondary/5 border-b border-border/40"
  >
    <div className="container mx-auto px-4 max-w-7xl">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
          Optional Growth Add-Ons
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Supercharge your campaigns with our dedicated creative and organic
          social media management tiers.
        </p>
      </div>

      {/* AI Creatives */}
      <div id="addons-creative" className="mb-24 scroll-mt-20">
        <div className="flex flex-col items-center justify-center gap-3 mb-10 text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Palette className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-3xl font-bold">AI Creatives</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We work with you to create all your marketing & sales creative
            needs, from scroll-stopping ad graphics to engaging short-form
            videos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Starter Creatives */}
          <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
            <CardHeader className="pb-6">
              <h4 className="text-xl font-bold mb-2">Starter Creatives</h4>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-extrabold text-foreground">
                  $497
                </span>
                <span className="text-muted-foreground font-medium">
                  AUD / month
                </span>
              </div>
              <p className="text-xs text-muted-foreground italic mb-4">
                (Excl. GST)
              </p>
              <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                Essential creative assets to keep your ad campaigns fresh.
              </p>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <ul className="space-y-3">
                {[
                  "15 Custom Graphics/mo",
                  "2 Short-form Video Edits",
                  "Ad Copywriting Variations",
                  "Monthly Creative Refresh",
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
                <a href="https://link.growthmonster.app/payment-link/6a06781a8b5b8ce07e5d1636">
                  Add to Package{" "}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </Card>

          {/* Professional Creatives */}
          <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
            <CardHeader className="pb-6">
              <h4 className="text-xl font-bold mb-2">Professional Creatives</h4>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-extrabold text-foreground">
                  $997
                </span>
                <span className="text-muted-foreground font-medium">
                  AUD / month
                </span>
              </div>
              <p className="text-xs text-muted-foreground italic mb-4">
                (Excl. GST)
              </p>
              <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                Scaled creative production for multi-campaign testing.
              </p>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <ul className="space-y-3">
                {[
                  "30 Custom Graphics/mo",
                  "4 Short-form Video Edits",
                  "A/B Test Creative Variations",
                  "Weekly Creative Refresh",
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
                <a href="https://link.growthmonster.app/payment-link/6a06781a8b5b8ce07e5d1636">
                  Add to Package{" "}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </Card>

          {/* Expert Creatives */}
          <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
            <CardHeader className="pb-6">
              <h4 className="text-xl font-bold mb-2">Expert Creatives</h4>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-extrabold text-foreground">
                  $1997
                </span>
                <span className="text-muted-foreground font-medium">
                  AUD / month
                </span>
              </div>
              <p className="text-xs text-muted-foreground italic mb-4">
                (Excl. GST)
              </p>
              <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                Unlimited creative support and dedicated direction.
              </p>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <ul className="space-y-3">
                {[
                  "Unlimited Graphic Requests",
                  "8 Short-form Video Edits",
                  "UGC Sourcing & Editing",
                  "Dedicated Creative Director",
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
                <a href="https://link.growthmonster.app/payment-link/6a06781a8b5b8ce07e5d1636">
                  Add to Package{" "}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Organic Social Media */}
      <div id="addons-social" className="scroll-mt-20">
        <div className="flex flex-col items-center justify-center gap-3 mb-10 text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Share2 className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-3xl font-bold">Organic Social Media</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Build brand awareness and community trust with consistent,
            high-quality organic content across your chosen platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Starter Social */}
          <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
            <CardHeader className="pb-6">
              <h4 className="text-xl font-bold mb-2">Starter Social</h4>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-extrabold text-foreground">
                  $597
                </span>
                <span className="text-muted-foreground font-medium">
                  AUD / month
                </span>
              </div>
              <p className="text-xs text-muted-foreground italic mb-4">
                (Excl. GST)
              </p>
              <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                Establish a consistent presence on your core platforms.
              </p>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <ul className="space-y-3">
                {[
                  "3 Posts per Week",
                  "2 Platforms (e.g., FB/IG)",
                  "Monthly Content Calendar",
                  "Basic Monthly Reporting",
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
                <a href="https://link.growthmonster.app/payment-link/6a067ab31d5a394a682e4b43">
                  Add to Package{" "}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </Card>

          {/* Professional Social */}
          <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
            <CardHeader className="pb-6">
              <h4 className="text-xl font-bold mb-2">Professional Social</h4>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-extrabold text-foreground">
                  $1197
                </span>
                <span className="text-muted-foreground font-medium">
                  AUD / month
                </span>
              </div>
              <p className="text-xs text-muted-foreground italic mb-4">
                (Excl. GST)
              </p>
              <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                Active community engagement and higher posting frequency.
              </p>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <ul className="space-y-3">
                {[
                  "5 Posts per Week",
                  "3 Platforms (FB/IG/LI)",
                  "Monthly Content Calendar",
                  "Weekly Reporting",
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
                <a href="https://link.growthmonster.app/payment-link/6a067ab31d5a394a682e4b43">
                  Add to Package{" "}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </Card>

          {/* Expert Social */}
          <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
            <CardHeader className="pb-6">
              <h4 className="text-xl font-bold mb-2">Expert Social</h4>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-extrabold text-foreground">
                  $1997
                </span>
                <span className="text-muted-foreground font-medium">
                  AUD / month
                </span>
              </div>
              <p className="text-xs text-muted-foreground italic mb-4">
                (Excl. GST)
              </p>
              <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                Full-scale brand dominance and proactive growth.
              </p>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <ul className="space-y-3">
                {[
                  "Daily Posting (7/week)",
                  "Up to 5 Platforms",
                  "Monthly Content Calendar",
                  "Weekly Reporting",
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
                <a href="https://link.growthmonster.app/payment-link/6a067ab31d5a394a682e4b43">
                  Add to Package{" "}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <div className="mt-16 p-8 rounded-3xl bg-secondary/5 border border-border/50 text-center">
        <div className="inline-flex items-center justify-center px-3 py-1 mb-4 text-xs font-bold uppercase tracking-wider rounded-full bg-primary/10 text-primary">
          Only for Qualified Businesses
        </div>
        <h4 className="text-xl font-bold mb-4">
          Need a completely bespoke integrated solution?
        </h4>
        <Button
          size="lg"
          className="rounded-full font-bold h-auto whitespace-normal text-center py-4 px-6"
          asChild
        >
          <a href="/growth-audit">
            Book a Growth Audit to discuss our Entreprise offerings
          </a>
        </Button>
      </div>
    </div>
  </section>
);
