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
import { CheckCircle2, ArrowRight } from "lucide-react";
import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_IDS,
  isValidOptinSubmission,
  HONEYPOT_FIELD,
  isHoneypotFilled,
} from "@/lib/tracking";

const TRACK_OPTIONS = [
  "Growth Machine Continuity (done for you)",
  "Growth OS Continuity (software & support)",
  "Not sure yet",
];

// Registered CRM custom field: "Growth Track Interest"
const TRACK_FIELD_ID = "6Sm3otYsFXQV0tYUiQRJ";

export const BuildPlanForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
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

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "my-growth-monster-build-plan",
      formData: {
        first_name: firstName,
        last_name: lastName,
        email: email.trim(),
        phone: phone.trim(),
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email Address",
        phone: "Phone / Mobile Number",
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
        formName: "My Growth Monster — Build Plan Request",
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
          Thanks {name.trim().split(" ")[0] || "there"} — we'll be in touch
          shortly to map your growth machine and confirm the right track for
          your business.
        </p>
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
          Get your build plan
        </h3>
        <p className="text-sm text-muted-foreground">
          Tell us where you want to start and we'll map the system we'd build
          for your business.
        </p>
      </div>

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
          Request my build plan
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          No spam. We'll only use your details to follow up on your request.
        </p>
      </div>
    </form>
  );
};
