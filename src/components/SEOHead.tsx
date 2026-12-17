import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  noIndex?: boolean;
  schemaJson?: object | object[];
}

const SITE_ORIGIN = "https://mygrowthmonster.com";
// 1200x630 social preview card — never the square logo, which renders badly in
// link previews.
const DEFAULT_OG_IMAGE =
  "https://vibe.filesafe.space/1797406855886078559/assets/49cb01ec-2558-4a40-87cf-d8427aed5fa7.png";

/**
 * Centralised SEO head component.
 * Renders page-specific title, description, canonical, Open Graph,
 * Twitter Card, robots, and optional JSON-LD structured data.
 * Place this at the top of every page, before the <main> tag.
 */
export const SEOHead = ({
  title,
  description,
  canonical = "/",
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
  schemaJson,
}: SEOHeadProps) => {
  const fullCanonical = canonical.startsWith("http")
    ? canonical
    : `${SITE_ORIGIN}${canonical}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullCanonical} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={fullCanonical} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {schemaJson &&
        (Array.isArray(schemaJson) ? schemaJson : [schemaJson]).map(
          (schema, i) => (
            <script key={i} type="application/ld+json">
              {JSON.stringify(schema)}
            </script>
          ),
        )}
    </Helmet>
  );
};

export default SEOHead;
