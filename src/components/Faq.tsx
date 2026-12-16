import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SEOHead } from "@/components/SEOHead";
import { HOME_FAQS, buildFaqSchema } from "@/lib/faqSchema";

export const Faq = () => {
  return (
    <section
      id="faq"
      className="py-16 md:py-24 bg-background border-t border-border/40"
    >
      {/* FAQ structured data for rich results + AI answer engines (AEO) */}
      <SEOHead
        title="Growth Monster FAQ — Pricing, Process & Partnership Questions"
        description="Answers to the most common questions about the Growth Monster Methodology, pricing, ad spend, contracts, setup time, and what happens to your assets."
        canonical="/#faq"
        schemaJson={buildFaqSchema(HOME_FAQS)}
      />
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Got questions? We've got answers about our process, pricing, and
            partnerships.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {HOME_FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border-border/50"
            >
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
