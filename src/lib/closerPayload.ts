import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_IDS,
} from "@/lib/tracking";
import {
  auditFocusLine,
  auditFocusShort,
  type AuditResult,
} from "@/lib/growthAudit";
import { buildResearchBrief } from "@/lib/researchBrief";
import { buildCloserSummary, type CloserAnswers } from "@/lib/closerFramework";

// Registered CRM custom fields.
const FIELD_IDS = {
  interest: "6Sm3otYsFXQV0tYUiQRJ", // Growth Track Interest
  painTarget: "Ap9KLtMWHbv16chFdgt3", // Pain Target
  painDuration: "SQKOLvLiep4EwNNtJKzW", // Pain Duration
  tried: "HPPs8CDtEm3GuqHq4sR9", // Already Tried
  painLabel: "EXExBQh7YAhiBRa06F4K", // Pain Label
  situationNow: "h4spLK4h7mh6HnplTyo9", // Situation Now
  historyContext: "xg6IQFmmpbCgDjbK7hhE", // History Context
  rootCause: "eJ70y61f0PCyzw9NVF2W", // Root Cause Belief
  priority: "gIY98JXlOtfhLVvPgzcr", // Opportunity Priority
  concern: "MPmK5BC4fmX3BcFnfaVQ", // Biggest Concern
  summary: "11b35w0IAyva5PWw96A4", // CLOSER Survey Summary
};

export interface CloserSubmissionInput {
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  answers: CloserAnswers;
  audit: AuditResult | null;
}

export const submitCloserSurvey = ({
  name,
  email,
  phone,
  company,
  website,
  answers,
  audit,
}: CloserSubmissionInput): Promise<boolean> => {
  const trimmedName = name.trim();
  const firstSpace = trimmedName.indexOf(" ");
  const firstName =
    firstSpace === -1 ? trimmedName : trimmedName.slice(0, firstSpace);
  const lastName = firstSpace === -1 ? "" : trimmedName.slice(firstSpace + 1);

  // The audit findings and the generated research brief travel with the
  // request so the agents start from the real bottleneck, not a blank page.
  const brief = audit
    ? buildResearchBrief(audit, {
        company,
        website,
        track: answers.interest,
      })
    : null;

  const auditFields = audit
    ? {
        audit_health_score: `${audit.overall}/100`,
        audit_health: audit.health.label,
        audit_stage: audit.stage
          ? `Stage ${audit.stage.step} — ${audit.stage.name}`
          : "Not captured",
        audit_recommended: audit.recommendation
          ? `${audit.recommendation.name} (${audit.recommendation.price})`
          : "Not captured",
        audit_bottleneck: auditFocusLine(audit),
        audit_secondary:
          audit.secondaryLabels.length > 0
            ? audit.secondaryLabels.join(", ")
            : "None",
        audit_fix_first: audit.fixes[0],
        audit_answers: Object.entries(audit.answerLabels)
          .map(([layerLabel, answer]) => `${layerLabel}: ${answer}`)
          .join(" | "),
        research_status: brief
          ? "Queued — agent research, then QC/QA before the session"
          : "No audit attached — intake research required",
        research_brief: brief?.crmSummary ?? "",
      }
    : {};

  const auditLabels = audit
    ? {
        audit_health_score: "Audit Health Score",
        audit_health: "Audit Health",
        audit_stage: "Growth Stage",
        audit_recommended: "Recommended Rung",
        audit_bottleneck: "Audit Bottleneck",
        audit_secondary: "Audit Secondary Constraints",
        audit_fix_first: "Audit Fix First",
        audit_answers: "Audit Answers",
        research_status: "Research Status",
        research_brief: "Pre-Session Research Brief",
      }
    : {};

  return postTrackingEvent(
    {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "my-growth-monster-build-plan",
      formData: {
        first_name: firstName,
        last_name: lastName,
        email: email.trim(),
        phone: phone.trim(),
        company_name: company.trim(),
        company_website: website.trim(),
        ...auditFields,
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email Address",
        phone: "Phone / Mobile Number",
        company_name: "Company Name",
        company_website: "Company Website",
        ...auditLabels,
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
        formName: audit
          ? `My Growth Monster — CLOSER Survey (${auditFocusShort(audit)})`
          : "My Growth Monster — CLOSER Survey",
      },
    },
    {
      customFields: {
        [FIELD_IDS.interest]: {
          value: answers.interest,
          label: "Growth Track Interest",
        },
        [FIELD_IDS.painTarget]: {
          value: answers.painTarget.trim() || undefined,
          label: "Pain Target",
        },
        [FIELD_IDS.painDuration]: {
          value: answers.painDuration || undefined,
          label: "Pain Duration",
        },
        [FIELD_IDS.tried]: {
          value: answers.tried.length ? answers.tried.join(", ") : undefined,
          label: "Already Tried",
        },
        [FIELD_IDS.painLabel]: {
          value: answers.painLabel,
          label: "Pain Label",
        },
        [FIELD_IDS.situationNow]: {
          value: answers.situationNow.trim() || undefined,
          label: "Situation Now",
        },
        [FIELD_IDS.historyContext]: {
          value: answers.historyContext.trim() || undefined,
          label: "History Context",
        },
        [FIELD_IDS.rootCause]: {
          value: answers.rootCause || undefined,
          label: "Root Cause Belief",
        },
        [FIELD_IDS.priority]: {
          value: answers.priority || undefined,
          label: "Opportunity Priority",
        },
        [FIELD_IDS.concern]: {
          value: answers.concern || undefined,
          label: "Biggest Concern",
        },
        [FIELD_IDS.summary]: {
          value: buildCloserSummary(answers, audit),
          label: "CLOSER Survey Summary",
        },
      },
    },
  );
};
