// CRM form-tracking helper for Growth Monster.
// Wired to the connected form_tracking integration (LeadConnector).

import { trackLead } from "@/lib/pixel";

type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };
type TrackingFileField = { file?: File; label: string };
type TrackingImageDataField = { dataUrl?: string; label: string };

export const TRACKING_IDS = {
  trackingId: "tk_c9eb03839611442b9162ed534f9d5684",
  locationId: "uDrkCUWr9CIY1iBpi0Qc",
  projectId: "1797406855886078559",
};

export const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: {
    customFields?: Record<RegisteredCustomFieldId, TrackingCustomField>;
    fileFields?: Record<RegisteredCustomFieldId, TrackingFileField>;
    imageDataFields?: Record<RegisteredCustomFieldId, TrackingImageDataField>;
  } = {},
): Promise<boolean> => {
  // Guard: analytics-only events (A/B test impressions/conversions, roadmap
  // milestones, diagnostic CTA clicks) are sent as "external_form_submission"
  // but carry no contact identity. LeadConnector creates a contact for every
  // such event, so these fire-and-forget events were generating hundreds of
  // blank contacts. If there is no usable name/email/phone, send nothing.
  if (trackingPayload.type === "external_form_submission") {
    const fd = trackingPayload.formData || {};
    const identityKeys = [
      "email",
      "phone",
      "first_name",
      "last_name",
      "full_name",
      "name",
    ];
    const hasIdentity = identityKeys.some((k) => {
      const v = fd[k];
      return typeof v === "string" && v.trim().length > 0;
    });
    if (!hasIdentity) return Promise.resolve(false);
  }

  const { customFields = {}, fileFields = {}, imageDataFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(imageDataFields)) {
    const dataUrl = field.dataUrl;
    if (!dataUrl) continue;
    if (!dataUrl.startsWith("data:image/")) {
      throw new Error("Image data field must be a data:image/* base64 string");
    }
    eventPayload.formData[key] = dataUrl;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(fileFields)) {
    const file = field.file;
    if (!file) continue;
    if (file.size > 50 * 1024 * 1024) {
      throw new Error("File must be 50 MB or smaller");
    }
    eventPayload.formData[key] = {
      filename: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
    };
    eventPayload.formLabels[key] = field.label;
    body.append(key, file, file.name);
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  // Resolves true only when the CRM actually accepted the event, so callers can
  // avoid showing a success message for a submission that never arrived.
  // Every failure is logged with the form id so a lost lead is traceable in the
  // browser console instead of vanishing silently.
  return fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
    method: "POST",
    headers: {
      version: "2021-07-28",
    },
    body,
  })
    .then((response) => {
      if (!response.ok) {
        console.error("[tracking] submission rejected by CRM", {
          formId: trackingPayload.formId,
          formName: (trackingPayload.properties as { formName?: string })
            ?.formName,
          status: response.status,
          statusText: response.statusText,
        });
        return false;
      }
      // A submission that carried contact identity and reached the CRM is a
      // real lead — tell the Meta Pixel so ad optimisation can see conversions
      // instead of page views only. No-op when consent was declined.
      trackLead(
        (trackingPayload.properties as { formName?: string })?.formName ??
          String(trackingPayload.formId ?? "Lead"),
      );
      return true;
    })
    .catch((error: unknown) => {
      console.error("[tracking] submission failed to send", {
        formId: trackingPayload.formId,
        formName: (trackingPayload.properties as { formName?: string })
          ?.formName,
        error,
      });
      return false;
    });
};

// Shown when a submission could not be delivered, so a visitor is never told
// "request received" for a request that never arrived.
export const SUBMIT_FAILED_MESSAGE =
  "We couldn't send your details just now — nothing was saved. Please check your connection and try again.";

export const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(
      /(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/,
    )?.[1];
    if (sid) return sid;
  } catch {
    // ignore
  }
  return crypto.randomUUID();
};

// Fire a behavioural milestone from the 90-Day Roadmap workspace into the CRM.
// The CRM's workflow builder can trigger automations on `formName` / `formId`.
export const trackRoadmapMilestone = (
  eventName: string,
  extra: Record<string, unknown> = {},
) => {
  postTrackingEvent({
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: "roadmap-milestone",
    formData: { milestone: eventName, ...extra },
    formLabels: { milestone: "Roadmap Milestone" },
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
      source: "ai_studio",
      projectId: TRACKING_IDS.projectId,
      formName: `Roadmap Milestone — ${eventName}`,
    },
  });
};

// Fire an analytics event when a user clicks a CTA on the diagnostic results
// screen, so we can measure which solutions the quiz drives traffic to.
export const trackDiagnosticResult = (
  offerId: string,
  offerName: string,
  offerHref: string,
) => {
  postTrackingEvent({
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: "diagnostic-result-cta",
    formData: {
      offerId,
      offerName,
      offerHref,
    },
    formLabels: {
      offerId: "Offer ID",
      offerName: "Offer Name",
      offerHref: "Offer URL",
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
      source: "ai_studio",
      projectId: TRACKING_IDS.projectId,
      formName: `Diagnostic Result CTA — ${offerName}`,
    },
  });
};

// --- Opt-in form validation & bot guard ---
// Lightweight client-side guard so blank or bot-filled submissions never reach
// the CRM analytics. A real visitor must supply a name, a valid email and a phone.

// Honeypot — bots tend to fill "company_url" / "website"; humans never see it
// because the field is visually hidden and tabIndex is -1.
export const HONEYPOT_FIELD = "company_url";

export const isHoneypotFilled = (value: string): boolean =>
  (value || "").trim().length > 0;

export const isValidOptinSubmission = (
  name: string,
  email: string,
  phone: string,
): boolean => {
  const n = (name || "").trim();
  const e = (email || "").trim();
  const p = (phone || "").trim();
  if (!n || !e || !p) return false;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) return false;
  // Reject names that are only symbols/whitespace/digits (common bot garbage).
  if (/^[\s\W\d]+$/.test(n)) return false;
  return true;
};
