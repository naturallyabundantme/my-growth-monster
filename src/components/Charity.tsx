import { Button } from "@/components/ui/button";
import { CheckCircle2, Heart, ArrowRight } from "lucide-react";

export const Charity = () => {
  return (
    <section id="charity" className="relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            <Heart className="w-4 h-4 mr-2" /> Growth For Good
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight text-foreground">
            Free CRM for Registered Charities
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Registered charities can apply for a free CRM account with
            automations through growthmonster.org. Eligibility and terms are
            confirmed when you apply.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center mb-8">
          <div className="space-y-5">
            <ul className="space-y-2.5">
              {[
                "Donor management & pipeline tracking",
                "Volunteer booking & scheduling",
                "Email & SMS campaign automation",
                "Event registration & ticketing",
                "Website builder & landing pages",
                "Full CRM with unlimited contacts",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <a href="https://mfp.org.au" className="relative block group">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-white dark:bg-card border border-border/50 relative shadow-lg p-6 flex flex-col items-center justify-between group-hover:border-primary/40 transition-all duration-300">
              <div className="w-full flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                  <Heart className="w-3.5 h-3.5" /> Proudly Sponsored
                </div>
              </div>

              <div className="w-full flex-1 flex items-center justify-center p-4">
                <img
                  src="https://vibe.filesafe.space/1797406855886078559/assets/4b865af6-0bbe-49b2-91a7-e5b5200c349d.png"
                  alt="The Mini Farm Project"
                  className="max-h-32 max-w-[220px] w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="w-full pt-3 border-t border-border/40 text-left">
                <p className="font-bold text-foreground text-base mb-0.5">
                  Mini Farm Project
                </p>
                <p className="text-primary text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Visit mfp.org.au <ArrowRight className="w-3 h-3" />
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export const CharityEligibility = () => {
  return (
    <section id="charity-eligibility" className="relative">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-card/60 backdrop-blur-sm border border-border/50 p-6 md:p-8 rounded-3xl text-center">
          <h3 className="text-xl font-bold mb-2 text-foreground">
            Is Your Charity Eligible?
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6 leading-relaxed text-sm md:text-base">
            If you're a registered charitable organisation (ACNC registered or
            equivalent), you qualify for complimentary setup, onboarding,
            training, and ongoing support — at no cost.
          </p>
          <Button
            size="lg"
            className="rounded-full font-bold shadow-lg shadow-primary/20 group"
            asChild
          >
            <a href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu">
              Apply for Charity Access{" "}
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform inline-block" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
