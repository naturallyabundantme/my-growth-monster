import { Helmet } from "react-helmet-async";
import { SITE_URL } from "@/lib/siteSchema";

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  noIndex?: boolean;
  schemaJson?: object | object[];
}

// 1200x630 social preview card — never the square logo, which renders badly in
// link previews.
const DEFAULT_OG_IMAGE =
  "https://vibe.filesafe.space/1797406855886078559/assets/49cb01ec-2558-4a40-87cf-d8427aed5fa7.png";

/**
 * Centralised SEO head component.
 * Renders page-specific title, description, canonical, Open Graph,
 * Twitter Card, robots, and optional JSON-LD structured data.
 *
 * The static defaults in index.html carry data-rh="true", so Helmet replaces
 * them here instead of leaving duplicate canonicals/descriptions behind.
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
    : `${SITE_URL}${canonical}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullCanonical} />
      <meta
        name="robots"
        content={
          noIndex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1"
        }
      />
      <meta property="og:site_name" content="My Growth Monster" />
      <meta property="og:locale" content="en_AU" />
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
