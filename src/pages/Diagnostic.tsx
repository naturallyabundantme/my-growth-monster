import { DiagnosticQuiz } from "@/components/DiagnosticQuiz";
import { SEOHead } from "@/components/SEOHead";
import { ArrowLeft } from "lucide-react";

const Diagnostic = () => {
  return (
    <>
      <SEOHead
        title="Growth Diagnostic Quiz | Growth Monster"
        description="Take our free 5-question diagnostic quiz to discover which Growth Monster offer fits your business stage and growth goals."
        canonical="/diagnostic"
        schemaJson={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Growth Monster Diagnostic Quiz",
          description:
            "Free 5-question diagnostic quiz that matches your business stage and goals to the right Growth Monster offer.",
          url: "https://growthmonster.org/diagnostic",
          applicationCategory: "BusinessApplication",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }}
      />
      <div className="min-h-screen bg-background">
        <div className="absolute top-6 left-4 md:left-6 z-50">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </a>
        </div>
        <DiagnosticQuiz />
      </div>
    </>
  );
};

export default Diagnostic;
