import { Button } from "@/components/ui/button";
import { CheckSquare } from "lucide-react";

export const CtaSection = () => {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden bg-primary border-t border-border/40">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000001a_1px,transparent_1px),linear-gradient(to_bottom,#0000001a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]"></div>
      <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground tracking-tight">
          Ready for Structured, Data-Driven Growth?
        </h2>
        <p className="text-xl text-primary-foreground/90 mb-10 leading-relaxed max-w-2xl mx-auto">
          Stop the marketing chaos and implement a process built for results.
          Book a free Growth Audit to learn how Growth Monster's methodology can
          transform your business.
        </p>
        <Button
          size="lg"
          variant="secondary"
          asChild
          className="rounded-full text-lg px-10 py-7 shadow-2xl text-primary hover:bg-white/90 font-bold mb-6 hover:scale-105 transition-transform duration-300 h-auto whitespace-normal"
        >
          <a href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu">
            Book Your Growth Audit Now
          </a>
        </Button>
        <p className="text-sm text-primary-foreground/80 flex items-center justify-center gap-2 font-medium">
          <CheckSquare className="h-4 w-4" /> Let's discuss your specific needs
        </p>
      </div>
    </section>
  );
};
