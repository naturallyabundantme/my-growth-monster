import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Ecosystem = () => {
  return (
    <section id="ecosystem" className="relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            Growth Beyond Business
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight text-foreground">
            Cultivating the Wider Ecosystem
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A share of our profits funds global initiatives in ecological
            restoration, mental wellness, and education via our partnership with
            PlanetWild.com.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
          <div className="space-y-5">
            <div className="bg-primary/10 border border-primary/20 p-5 rounded-2xl">
              <h4 className="font-bold text-base mb-2 text-foreground">
                The PlanetWild Initiative
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                Join with the referral code and{" "}
                <strong className="text-primary">
                  PlanetWild plants 12 trees
                </strong>{" "}
                — six for you, six for your referral.
              </p>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Community Code:
                </span>
                <div className="bg-background px-4 py-1.5 rounded-lg border border-border font-mono font-bold text-primary tracking-widest shadow-inner">
                  MZ3JXK
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-muted relative shadow-lg">
              <img
                src="https://vibe.filesafe.space/1797406855886078559/assets/81083231-abd4-46ae-8130-f9eea1daac6c.jpg"
                alt="Environmental Initiative"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <p className="text-white font-medium text-sm md:text-base">
                  Partnering with PlanetWild.com to restore ecosystems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const EcosystemClosing = () => {
  return (
    <section className="py-16 md:py-24 text-center">
      <div className="container mx-auto px-4 max-w-4xl">
        <h3 className="text-3xl md:text-4xl font-bold mb-5 text-foreground">
          Let's Stop Grinding. Let's Start Growing.
        </h3>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6 leading-relaxed">
          You've fought hard to get your business to this peak. Now let's map
          out the way forward — no corporate jargon, no high-pressure tactics.
        </p>
        <p className="text-lg font-medium text-primary mb-8 italic">
          "Just be cool... it's a party. Let's build a business ecosystem that
          runs like a machine, so you can step back into your true superpower as
          the visionary."
        </p>
        <Button
          size="lg"
          className="rounded-full text-lg px-10 py-7 shadow-xl shadow-primary/20 font-bold"
          asChild
        >
          <a href="/growth-audit">
            Book Your Growth Audit <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </Button>
      </div>
    </section>
  );
};
