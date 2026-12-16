import SaasPage from "@/components/saas/SaasPage";
import { SEOHead } from "@/components/SEOHead";
import { WAVING_MONSTER } from "@/components/saas/data";

const Saas = () => (
  <>
    <SEOHead
      title="Growth Monster App — Cancel 14+ Subscriptions & Scale Faster"
      description="The all-in-one integrated Sales & Marketing CRM. Replace 14+ software subscriptions and work smarter with Data, Automation & AI — 30-day free trial."
      canonical="/saas"
      ogImage={WAVING_MONSTER}
      schemaJson={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: "Growth Monster App",
        description:
          "All-in-one integrated Sales & Marketing CRM with data, automation and AI in one place.",
        brand: { "@type": "Brand", name: "Growth Monster" },
        offers: [
          {
            "@type": "Offer",
            price: "167",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            price: "197",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
        ],
      }}
    />
    <SaasPage />
  </>
);

export default Saas;
