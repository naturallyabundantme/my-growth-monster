import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  ShieldCheck,
  User,
  Mail,
  Phone,
} from "lucide-react";
import { toast } from "sonner";
import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_IDS,
  trackRoadmapMilestone,
  SUBMIT_FAILED_MESSAGE,
} from "@/lib/tracking";
import { SubmitFallback } from "@/components/leadmagnet/SubmitFallback";
import { GoalItem } from "./RoadmapGoalsStep";

// Registered CRM custom-field IDs (form_tracking integration)
const CUSTOM_FIELD_IDS = {
  strategyNotes: "ZDhX42WesqhKFaNbB0x7",
  systemsNotes: "KakQZNh1g03Ed6hPJOuF",
  teamNotes: "KcqA3Q1DbWXHQ026mN1z",
  goal1: "PAMi0yEDZuZ9ql7EJlCo",
  goal2: "jS6R7v23IvUfno1jxU1F",
  goal3: "NX7V7Z8ecq5MPZZ2BHEY",
};

interface CrmSubmitProps {
  strategyNotes: string;
  systemsNotes: string;
  teamNotes: string;
  goals: GoalItem[];
}

const formatGoal = (g: GoalItem): string => {
  const actions = (g.actions || [])
    .filter((a) => a && a.trim())
    .map((a) => `  • ${a.trim()}`)
    .join("\n");
  return [
    `Statement: ${g.statement || "(not set)"}`,
    `Owner: ${g.owner || "(unassigned)"}`,
    `Due: ${g.due || "Day 90"}`,
    `Key Actions:\n${actions || "  • (none defined)"}`,
    `KPIs: ${g.kpis.trim() || "(none specified)"}`,
  ].join("\n");
};

const RoadmapCrmSubmit: React.FC<CrmSubmitProps> = ({
  strategyNotes,
  systemsNotes,
  teamNotes,
  goals,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email so we can send this to your coach.");
      return;
    }
    setSubmitting(true);
    setFailed(false);

    const trimmedName = name.trim();
    const firstSpace = trimmedName.indexOf(" ");
    const firstName =
      firstSpace === -1 ? trimmedName : trimmedName.slice(0, firstSpace);
    const lastName = firstSpace === -1 ? "" : trimmedName.slice(firstSpace + 1);

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "90-day-roadmap-workspace",
      formData: {
        first_name: firstName,
        last_name: lastName,
        email: email.trim(),
        phone: phone.trim(),
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Business Email",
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
        formName: "90-Day Roadmap Workspace Send",
      },
    };

    const sent = await postTrackingEvent(trackingPayload, {
      customFields: {
        [CUSTOM_FIELD_IDS.strategyNotes]: {
          value: strategyNotes.trim() || "(no notes)",
          label: "Strategy Notes",
        },
        [CUSTOM_FIELD_IDS.systemsNotes]: {
          value: systemsNotes.trim() || "(no notes)",
          label: "Systems Notes",
        },
        [CUSTOM_FIELD_IDS.teamNotes]: {
          value: teamNotes.trim() || "(no notes)",
          label: "Team Notes",
        },
        [CUSTOM_FIELD_IDS.goal1]: {
          value: formatGoal(goals[0] || ({} as GoalItem)),
          label: "Goal 1",
        },
        [CUSTOM_FIELD_IDS.goal2]: {
          value: formatGoal(goals[1] || ({} as GoalItem)),
          label: "Goal 2",
        },
        [CUSTOM_FIELD_IDS.goal3]: {
          value: formatGoal(goals[2] || ({} as GoalItem)),
          label: "Goal 3",
        },
      },
    });

    setSubmitting(false);

    if (!sent) {
      setFailed(true);
      toast.error(SUBMIT_FAILED_MESSAGE);
      return;
    }

    setFailed(false);
    setSubmitted(true);
    toast.success("Workspace sent to your Growth Coach!");
    trackRoadmapMilestone("sent_to_coach");
  };

  return (
    <div className="rounded-3xl border border-primary/30 bg-gradient-to-b from-card to-primary/5 p-6 md:p-10 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-2">
            <Send className="w-3.5 h-3.5" />
            Send To Your Growth Coach
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold font-display text-foreground tracking-tight">
            Get Expert Eyes On Your 90-Day Plan
          </h3>
          <p className="text-sm text-muted-foreground mt-1.5 max-w-2xl">
            Share your workspace with our team. We'll review your pillars, goals
            and KPIs and come back with tailored feedback — no obligation.
          </p>
        </div>
      </div>

      {submitted ? (
        <div className="py-10 text-center space-y-4">
          <CheckCircle2 className="w-14 h-14 text-primary mx-auto animate-bounce" />
          <h4 className="text-xl font-bold font-display text-foreground">
            Workspace Received!
          </h4>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Your 90-Day Growth Roadmap has been sent to your Growth Coach. We'll
            be in touch shortly with personalised feedback.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <User className="w-3.5 h-3.5 text-primary" /> Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Alex Smith"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <Mail className="w-3.5 h-3.5 text-primary" /> Email
              </label>
              <input
                type="email"
                placeholder="alex@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <Phone className="w-3.5 h-3.5 text-primary" /> Phone
              </label>
              <input
                type="tel"
                placeholder="+61 400 000 000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {failed && <SubmitFallback />}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              We respect your privacy. Unsubscribe at any time.
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-95 transition-all shadow-xl shadow-primary/25 cursor-pointer disabled:opacity-50 w-full sm:w-auto justify-center"
            >
              {submitting ? "Sending..." : "Send to my Growth Coach"}
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default RoadmapCrmSubmit;
