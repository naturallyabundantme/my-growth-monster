// UTM tracking helper for Growth Monster external links.
// Appends standard UTM parameters to outbound URLs so traffic source,
// campaign and placement are tracked in analytics.

interface UtmOptions {
  campaign: string;
  content?: string;
  term?: string;
  medium?: string;
  source?: string;
}

const DEFAULT_SOURCE = "growthmonster";
const DEFAULT_MEDIUM = "website";

/**
 * Append UTM parameters to a URL. Existing UTM params on the URL are
 * preserved and not overwritten. Non-absolute URLs (anchors, internal
 * routes) are returned unchanged.
 */
export const buildUtmUrl = (url: string, opts: UtmOptions): string => {
  if (!/^https?:\/\//i.test(url)) return url;
  try {
    const u = new URL(url);
    const set = (key: string, value: string) => {
      if (!u.searchParams.has(key)) u.searchParams.set(key, value);
    };
    set("utm_source", opts.source ?? DEFAULT_SOURCE);
    set("utm_medium", opts.medium ?? DEFAULT_MEDIUM);
    set("utm_campaign", opts.campaign);
    if (opts.content) set("utm_content", opts.content);
    if (opts.term) set("utm_term", opts.term);
    return u.toString();
  } catch {
    return url;
  }
};

// Pre-built offer links with UTM tracking attached.
export const LEAD_GEN_OFFER_URL = buildUtmUrl("https://offer.aiads.agency", {
  campaign: "services-lead-gen",
  content: "services-dropdown-lead-gen",
  medium: "referral",
});

// The old automation offer domain no longer resolves, so this points at the
// Growth Audit booking section on the home page.
export const AUTOMATION_OFFER_URL = "/#book-session";

export const REAL_ESTATE_LEADS_URL = buildUtmUrl(
  "https://aigrowthpartnership.com",
  {
    campaign: "pay-per-deal-real-estate-leads",
    content: "how-we-help-dfy",
    medium: "referral",
  },
);

export const MANAGED_AGENTS_URL = buildUtmUrl("https://aigrowthagents.com", {
  campaign: "managed-agents",
  content: "how-we-help-dfy",
  medium: "referral",
});

// The free Growth Portal lives at mygrowth.monster (member.* returned 404).
export const MEMBERSHIP_URL = buildUtmUrl("https://mygrowth.monster", {
  campaign: "growth-monster-membership",
  content: "how-we-help-diy",
  medium: "referral",
});
