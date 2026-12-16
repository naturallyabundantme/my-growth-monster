// A/B test engine for Growth Monster.
// Deterministic per-visitor split + CRM impression/conversion tracking.
//
// This is a REAL A/B test that runs entirely in the browser:
//  1. Each visitor is permanently assigned a variant via a stable
//     localStorage bucket (same person always sees the same headline).
//  2. An "impression" event is fired into the CRM the moment a variant
//     headline is shown.
//  3. A "conversion" event is fired when the visitor clicks a tracked CTA.
//
// Results are measured in the CRM analytics by grouping events on
// `test_name` + `variant_id` and comparing the conversion rate of
// Variant A vs Variant B.

import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_IDS,
} from "@/lib/tracking";

export interface AbTestVariant {
  id: string;
  label: string;
  headline: string;
  /** Optional substring of `headline` to render in the brand gradient. */
  gradientSegment?: string;
  /** Relative traffic weight (50 + 50 = 50/50 split). */
  weight: number;
}

export interface AbTestConfig {
  name: string;
  pageId: string;
  enabled: boolean;
  description: string;
  variants: AbTestVariant[];
}

/**
 * Homepage hero H1 A/B test.
 *
 * Control (Variant A, 50%): "The Blueprint for Predictable, Profitable Growth"
 * Variant B (50%):           "More Leads. More Clients. More Profit. Less Chaos."
 *
 * Set `enabled: false` to pause the test and serve the control to everyone.
 */
export const HERO_HEADLINE_TEST: AbTestConfig = {
  name: "homepage-hero-headline",
  pageId: "0DS0Z0vObaBOiFGscPVE",
  enabled: true,
  description:
    "Homepage hero H1 — control vs. benefits-driven outcome headline.",
  variants: [
    {
      id: "A",
      label: "Control — The Blueprint for Predictable, Profitable Growth",
      headline: "The Blueprint for Predictable, Profitable Growth",
      gradientSegment: "Predictable, Profitable Growth",
      weight: 50,
    },
    {
      id: "B",
      label: "Variant B — More Leads. More Clients. More Profit. Less Chaos.",
      headline: "More Leads. More Clients. More Profit. Less Chaos.",
      gradientSegment: "Less Chaos.",
      weight: 50,
    },
  ],
};

// --- Deterministic bucketing ------------------------------------------------

const VISITOR_KEY = "gm_visitor_id";
const BUCKET_PREFIX = "gm_ab_bucket_";

function getVisitorId(): string {
  try {
    const id = localStorage.getItem(VISITOR_KEY);
    if (id) return id;
  } catch {
    // ignore
  }
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  try {
    localStorage.setItem(VISITOR_KEY, id);
  } catch {
    // ignore
  }
  return id;
}

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

/**
 * Returns the variant this visitor is bucketed into.
 * The bucket is hashed from the test name + stable visitor ID, then
 * persisted so the same person always lands in the same bucket.
 */
export function pickVariant(config: AbTestConfig): AbTestVariant {
  const total = config.variants.reduce((sum, v) => sum + v.weight, 0);
  const bucketKey = `${BUCKET_PREFIX}${config.name}`;

  let bucket: number | null = null;
  try {
    const stored = localStorage.getItem(bucketKey);
    if (stored != null) {
      const n = parseInt(stored, 10);
      if (!Number.isNaN(n)) bucket = n;
    }
  } catch {
    // ignore
  }

  if (bucket == null) {
    bucket = hashString(`${config.name}:${getVisitorId()}`) % total;
    try {
      localStorage.setItem(bucketKey, String(bucket));
    } catch {
      // ignore
    }
  }

  let acc = 0;
  for (const variant of config.variants) {
    acc += variant.weight;
    if (bucket < acc) return variant;
  }
  return config.variants[config.variants.length - 1];
}

export function getAbVisitorId(): string {
  return getVisitorId();
}

// --- CRM event tracking ------------------------------------------------------

export type AbEventType = "impression" | "conversion";

/**
 * Fire an A/B test event into the CRM tracking integration.
 *
 * The CRM workflow builder can trigger automations on `formName` / `formId`,
 * and the analytics dashboard can group by `test_name` + `variant_id` +
 * `event_type` to compare Variant A vs Variant B.
 */
export function trackAbEvent(
  config: AbTestConfig,
  variant: AbTestVariant,
  eventType: AbEventType,
  conversionLabel = "",
): void {
  postTrackingEvent({
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: `ab-test-${config.name}`,
    formData: {
      test_name: config.name,
      test_page_id: config.pageId,
      variant_id: variant.id,
      variant_label: variant.label,
      event_type: eventType,
      conversion_label: conversionLabel,
      visitor_id: getVisitorId(),
    },
    formLabels: {
      test_name: "A/B Test",
      test_page_id: "Page ID",
      variant_id: "Variant",
      variant_label: "Variant Label",
      event_type: "Event Type",
      conversion_label: "Conversion CTA",
      visitor_id: "Visitor ID",
    },
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    trackingId: TRACKING_IDS.trackingId,
    locationId: TRACKING_IDS.locationId,
    projectId: TRACKING_IDS.projectId,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
        ? "mobile"
        : "desktop",
      source: "ai_studio_ab_test",
      formName: `A/B Test ${eventType} — ${config.name} (Variant ${variant.id})`,
    },
  });
}
