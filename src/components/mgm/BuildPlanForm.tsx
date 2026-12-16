import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle2,
  ArrowRight,
  Activity,
  AlertTriangle,
  Bot,
  ClipboardCheck,
} from "lucide-react";
import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_IDS,
  isValidOptinSubmission,
  HONEYPOT_FIELD,
  isHoneypotFilled,
} from "@/lib/tracking";
import { useAuditResult } from "@/lib/growthAudit";
import { buildResearchBrief } from "@/lib/researchBrief";

const TRACK_OPTIONS = [
  "Growth Machine Continuity (done for you)",
  "Growth OS Continuity (software & support)",
  "Not sure yet",
];

// Registered CRM custom field: "Growth Track Interest"
const TRACK_FIELD_ID = "6Sm3otYsFXQV0tYUiQRJ";

export const BuildPlanForm = () => {
  const audit = useAuditResult();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [track, setTrack] = useState(TRACK_OPTIONS[0]);
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isHoneypotFilled(honeypot)) {
      setSubmitted(true);
      return;
    }

    if (!isValidOptinSubmission(name, email, phone)) return;

    const trimmedName = name.trim();
    const firstSpace = trimmedName.indexOf(" ");
    const firstName =
      firstSpace === -1 ? trimmedName : trimmedName.slice(0, firstSpace);
    const lastName = firstSpace === -1 ? "" : trimmedName.slice(firstSpace + 1);

    // The audit findings and the generated research brief travel with the
    // request so the agents start from the real bottleneck, not a blank page.
    const brief = audit
      ? buildResearchBrief(audit, { company, website, track })
      : null;

    const auditFields = audit
      ? {
          audit_health_score: `${audit.overall}/100`,
          audit_health: audit.health.label,
          audit_bottleneck: `${audit.bottleneckLabel} — ${audit.bottleneckTitle}`,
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
          audit_bottleneck: "Audit Bottleneck",
          audit_secondary: "Audit Secondary Constraints",
          audit_fix_first: "Audit Fix First",
          audit_answers: "Audit Answers",
          research_status: "Research Status",
          research_brief: "Pre-Session Research Brief",
        }
      : {};

    const trackingPayload = {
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
          ? `My Growth Monster — Growth Plan Request (${audit.bottleneckLabel} bottleneck)`
          : "My Growth Monster — Growth Plan Request",
      },
    };

    postTrackingEvent(trackingPayload, {
      customFields: {
        [TRACK_FIELD_ID]: {
          value: track,
          label: "Growth Track Interest",
        },
      },
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-primary/30 bg-card p-8 md:p-10 text-center shadow-2xl">
        <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-primary" />
        <h3 className="text-2xl font-bold text-foreground mb-2">
          Request received
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          Thanks {name.trim().split(" ")[0] || "there"} — your brief is queued.
          The agents are researching{" "}
          {audit ? audit.bottleneckLabel.toLowerCase() : "your bottleneck"}{" "}
          first, a strategist QC/QA's the findings, then we'll be in touch to
          walk it through with you.
        </p>
        {audit && (
          <p className="mt-3 text-xs text-muted-foreground">
            Attached to your request: audit score {audit.overall}/100 ·{" "}
            {audit.bottleneckTitle} · research brief + QC checklist.
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl rounded-3xl border border-border/60 bg-card p-7 md:p-9 text-left shadow-2xl"
    >
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-bold text-foreground mb-2">
          Get your growth plan
        </h3>
        <p className="text-sm text-muted-foreground">
          {audit
            ? `Your audit flagged ${audit.bottleneckLabel} as the bottleneck. We'll map the plan to fix that first.`
            : "Tell us where you want to start and we'll map the system we'd build for your business."}
        </p>
      </div>

      {audit ? (
        <div className="mb-6 rounded-2xl border border-primary/30 bg-primary/5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-primary">
              <Activity className="h-3.5 w-3.5" /> Audit attached
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {audit.overall}/100 · {audit.health.label}
            </span>
          </div>
          <p className="mt-2.5 flex items-start gap-2 text-sm font-semibold text-foreground">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
            <span>
              {audit.bottleneckLabel}
              <span className="block text-xs font-normal text-muted-foreground">
                {audit.bottleneckTitle}
              </span>
            </span>
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Fix first:</span>{" "}
            {audit.fixes[0]}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Bot className="h-3.5 w-3.5 text-primary" /> Agent research queued
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ClipboardCheck className="h-3.5 w-3.5 text-primary" /> QC/QA
              before your session
            </span>
          </div>
          <a
            href="#growth-audit"
            className="mt-3 inline-block text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            Retake the audit
          </a>
        </div>
      ) : (
        <p className="mb-6 rounded-2xl border border-border/60 bg-secondary/5 p-4 text-center text-xs leading-relaxed text-muted-foreground">
          Not taken the audit yet?{" "}
          <a
            href="#growth-audit"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Run the 2-minute growth audit
          </a>{" "}
          and we'll attach your bottleneck — plus the research brief the agents
          run before your session.
        </p>
      )}

      {/* Honeypot — hidden from humans, bots fill it */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <input
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="mgm-name" className="text-sm font-semibold">
            Full Name
          </Label>
          <Input
            id="mgm-name"
            type="text"
            placeholder="e.g. Alex Smith"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="rounded-lg bg-background border-border focus:border-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="mgm-email" className="text-sm font-semibold">
              Email Address
            </Label>
            <Input
              id="mgm-email"
              type="email"
              placeholder="alex@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-lg bg-background border-border focus:border-primary"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mgm-phone" className="text-sm font-semibold">
              Phone
            </Label>
            <Input
              id="mgm-phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="rounded-lg bg-background border-border focus:border-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="mgm-company" className="text-sm font-semibold">
              Company
            </Label>
            <Input
              id="mgm-company"
              type="text"
              placeholder="e.g. Northline Roofing"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="rounded-lg bg-background border-border focus:border-primary"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mgm-website" className="text-sm font-semibold">
              Website
            </Label>
            <Input
              id="mgm-website"
              type="text"
              placeholder="yourcompany.com"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="rounded-lg bg-background border-border focus:border-primary"
            />
          </div>
        </div>
        <p className="-mt-1 text-xs text-muted-foreground">
          Company and website let the agents research your actual market — skip
          them if you'd rather not share yet.
        </p>

        <div className="space-y-1.5">
          <Label htmlFor="mgm-track" className="text-sm font-semibold">
            I'm interested in
          </Label>
          <Select value={track} onValueChange={setTrack}>
            <SelectTrigger id="mgm-track" className="rounded-lg bg-background">
              <SelectValue placeholder="Choose a track" />
            </SelectTrigger>
            <SelectContent>
              {TRACK_OPTIONS.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full rounded-full py-6 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all"
        >
          Request my growth plan
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          No spam. We'll only use your details to follow up on your request.
        </p>
      </div>
    </form>
  );
};
