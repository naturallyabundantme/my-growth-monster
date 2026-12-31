import { SEOHead } from "@/components/SEOHead";
import IntroPricingPage from "@/components/saas/IntroPricingPage";

const IntroPricing = () => (
  <>
    <SEOHead
      title="Intro Plans | Growth Monster App"
      description="Starter software plans at A$7/mo and A$27/mo for businesses just testing or starting out. No GST added. Inclusions confirmed at sign-up."
      canonical="/intro-pricing"
      ogImage="https://vibe.filesafe.space/1797406855886078559/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
      schemaJson={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: "Growth Monster App — Intro Plans",
        description:
          "All-in-one CRM intro plans from $7/month for businesses just testing or starting out.",
        brand: { "@type": "Brand", name: "Growth Monster" },
      }}
    />
    <IntroPricingPage />
  </>
);

export default IntroPricing;
