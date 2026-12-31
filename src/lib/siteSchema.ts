/**
 * Site-wide structured data (Organization + WebSite) for SEO and AI answer
 * engines. The same objects are rendered statically in index.html for crawlers
 * that don't execute JavaScript — keep the two in sync.
 */
export const SITE_URL = "https://mygrowthmonster.com";

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "Growth Monster",
  alternateName: "My Growth Monster",
  url: `${SITE_URL}/`,
  logo: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png",
  image:
    "https://vibe.filesafe.space/1797406855886078559/assets/49cb01ec-2558-4a40-87cf-d8427aed5fa7.png",
  description:
    "Growth Monster helps ambitious, busy business owners and entrepreneurs make the most of the resources they already have, so they avoid burnout and see their vision come true. For established service businesses that are fully booked but still run everything through the owner, we audit, design, build and manage the follow-up system.",
  slogan: "You're fully booked. But everything still runs through you.",
  areaServed: { "@type": "Country", name: "Australia" },
  priceRange: "A$0–A$2,997/mo",
  currenciesAccepted: "AUD",
  knowsAbout: [
    "Business automation for service businesses",
    "Lead follow-up systems",
    "Lead nurturing",
    "CRM for small business",
    "CRM automation",
    "Building business systems",
    "Sales pipeline management",
    "Meta and Google ads strategy",
    "Offer design",
    "Conversion rate optimisation",
    "Performance coaching for business owners",
  ],
  sameAs: [
    "https://www.facebook.com/growthmonsterorg",
    "https://www.instagram.com/growthmonsterorg",
    "https://www.linkedin.com/company/growthmonsterorg",
    "https://growthmonster.app",
    "https://growthmonster.org",
  ],
};

export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "My Growth Monster",
  url: `${SITE_URL}/`,
  inLanguage: "en-AU",
  publisher: { "@id": `${SITE_URL}/#organization` },
};
