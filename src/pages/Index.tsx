import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  Rocket,
  CheckSquare,
  Compass,
  ArrowRight,
} from "lucide-react";
import { HERO_HEADLINE_TEST } from "@/lib/abTest";
import { useAbTest } from "@/hooks/useAbTest";
import { useAbConversion } from "@/hooks/useAbConversion";
import { HowWeHelp } from "@/components/HowWeHelp";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { WhyProcess } from "@/components/WhyProcess";
import { RoiCalculator } from "@/components/RoiCalculator";
import { Ecosystem, EcosystemClosing } from "@/components/Ecosystem";
import { TechStack } from "@/components/TechStack";
import { Charity, CharityEligibility } from "@/components/Charity";
import { CtaSection } from "@/components/CtaSection";
import { SEOHead } from "@/components/SEOHead";

const Index = () => {
  // A/B test — homepage hero headline (control vs. variant B).
  const { variant } = useAbTest(HERO_HEADLINE_TEST);
  const trackConversion = useAbConversion(HERO_HEADLINE_TEST, variant);
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (!hash) return;

      if (hash.startsWith("#addons-")) {
        setTimeout(() => {
          const element = document.getElementById(hash.substring(1));
          if (element) {
            const y = element.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: y, behavior: "smooth" });
          }
        }, 100);
      } else if (!hash.startsWith("#packages-")) {
        setTimeout(() => {
          const element = document.getElementById(hash.substring(1));
          if (element) {
            const y = element.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: y, behavior: "smooth" });
          }
        }, 100);
      }
    };

    window.addEventListener("hashchange", handleHash);
    handleHash();

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      const href = anchor?.getAttribute("href");
      if (href && href.startsWith("#")) {
        if (window.location.hash === href) {
          e.preventDefault();
          handleHash();
        }
      }
    };
    document.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("hashchange", handleHash);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div className="w-full bg-background selection:bg-primary/20">
      <SEOHead
        title="Growth Monster — Self-Improving Growth Systems for Predictable, Profitable Growth"
        description="Growth Monster creates and manages self-improving growth systems — data-driven engines that learn and compound results over time. Stop guessing and start growing with predictable leads, automated follow-up and a proven Core 5 methodology."
        canonical="/home"
        ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
        schemaJson={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Growth Monster",
            url: "https://growthmonster.org",
            logo: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png",
            description:
              "Structured, data-driven systems designed to build scalable growth in service-based businesses.",
            sameAs: ["https://growthmonster.org"],
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Growth Monster",
            url: "https://growthmonster.org",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://growthmonster.org/?s={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          },
        ]}
      />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]"></div>
        <div className="container relative mx-auto px-4 text-center z-10">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-8 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            <Rocket className="w-4 h-4 mr-2" />
            The Growth Monster Methodology
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold max-w-5xl mx-auto leading-tight mb-8 tracking-tight text-foreground">
            {variant && variant.gradientSegment ? (
              (() => {
                const headline = variant.headline;
                const seg = variant.gradientSegment;
                const idx = headline.indexOf(seg);
                if (idx === -1) {
                  return <span>{headline}</span>;
                }
                return (
                  <>
                    {headline.slice(0, idx)}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                      {seg}
                    </span>
                    {headline.slice(idx + seg.length)}
                  </>
                );
              })()
            ) : (
              <>
                The Blueprint for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                  Predictable, Profitable Growth
                </span>
              </>
            )}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            Tired of scattered efforts and inconsistent results? Growth Monster
            creates and manages self-improving growth systems — data-driven
            engines that learn, adapt, and compound your results over time using
            proven systems and automations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              asChild
              onClick={() => trackConversion("Book a Growth Audit")}
              className="rounded-full text-base px-8 py-6 w-full sm:w-auto shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
            >
              <a href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu">
                Book a Growth Audit
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="rounded-full text-base px-8 py-6 w-full sm:w-auto transition-all font-semibold bg-background/50 backdrop-blur-sm border-primary/20 hover:bg-primary/10 hover:text-primary cursor-pointer"
            >
              <a href="/process">Explore the Process</a>
            </Button>
          </div>
          <div className="mt-10 flex items-center justify-center gap-3 text-sm text-muted-foreground font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> Clarity
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> Structure
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> Results
            </span>
          </div>

          {/* Growth Diagnostic */}
          <div className="mt-14 max-w-2xl mx-auto">
            <a
              href="/diagnostic"
              className="group block rounded-2xl border border-border/60 bg-secondary/5 hover:border-primary/40 hover:bg-primary/5 transition-all p-5 md:p-6"
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Compass className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-foreground text-base md:text-lg">
                    Not sure where to start?{" "}
                    <span className="text-primary">
                      Take the 60-second Diagnostic
                    </span>
                  </p>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    Answer 5 quick questions and we'll match you with the right
                    solution.
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* ROI Calculator Section */}
      <RoiCalculator />

      {/* Why Process Works Section */}
      <WhyProcess />

      {/* How We Help You Grow Section */}
      <HowWeHelp />

      {/* About Us Section */}
      <About />

      {/* Tech Stack Section - Enabled by Leading Technology */}
      <TechStack />

      {/* Ecosystem + Charity — side by side */}
      <section className="bg-secondary/5 border-b border-border/40 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div className="[&>section]:py-0 [&>section]:border-0 [&>section]:bg-transparent [&>section>div]:max-w-none [&>section>div]:px-0">
              <Ecosystem />
            </div>
            <div className="[&>section]:py-0 [&>section]:border-0 [&>section]:bg-transparent [&>section>div]:max-w-none [&>section>div]:px-0">
              <Charity />
            </div>
          </div>
        </div>
      </section>

      {/* Charity eligibility — full width single column */}
      <section className="bg-secondary/5 border-b border-border/40 pb-16 md:pb-24">
        <CharityEligibility />
      </section>

      {/* Ecosystem closing — full width */}
      <EcosystemClosing />

      {/* CTA Section */}
      <CtaSection />
    </div>
  );
};

export default Index;
