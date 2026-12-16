import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CalendarClock,
  CheckCircle2,
  Loader2,
  ArrowRight,
  ShieldCheck,
  Video,
} from "lucide-react";
import {
  getTrackingSessionId,
  postTrackingEvent,
  TRACKING_IDS,
} from "@/lib/tracking";
import {
  auditFocusLine,
  auditFocusShort,
  useAuditResult,
} from "@/lib/growthAudit";
import { buildResearchBrief } from "@/lib/researchBrief";

const BOOKING_API_URL = "https://backend.leadconnectorhq.com";
const VIBE_API_URL = "https://backend.leadconnectorhq.com/vibe-ai";
const LOCATION_ID = "uDrkCUWr9CIY1iBpi0Qc";
const CALENDAR_ID = "va3q63hRDonoLgp4AChu";

const getBrowserTimezone = () =>
  Intl.DateTimeFormat().resolvedOptions().timeZone;

const clampAvailabilityRange = (startMs: number, endMs: number) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startDate = Math.max(startMs, today.getTime());
  const maxEndDate = startDate + 31 * 24 * 60 * 60 * 1000;
  const endDate = Math.min(Math.max(endMs, startDate), maxEndDate);
  return { startDate, endDate };
};

type SlotMap = Record<string, { slots?: string[] }>;

const fetchCalendarFreeSlots = async (startMs: number, endMs: number) => {
  const { startDate, endDate } = clampAvailabilityRange(startMs, endMs);
  const params = new URLSearchParams({
    startDate: String(startDate),
    endDate: String(endDate),
    timezone: getBrowserTimezone(),
  });
  const response = await fetch(
    `${BOOKING_API_URL}/calendars/${CALENDAR_ID}/free-slots?${params}`,
  );
  if (!response.ok) throw new Error("Failed to fetch availability");
  return (await response.json()) as SlotMap;
};

const submitCalendarBooking = async (payload: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  selectedSlot: string;
  notes?: string;
}) => {
  const response = await fetch(`${VIBE_API_URL}/booking/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      locationId: LOCATION_ID,
      calendarId: CALENDAR_ID,
      ...payload,
      selectedTimezone: getBrowserTimezone(),
      sessionId: getTrackingSessionId(),
      customFields: [],
    }),
  });
  if (!response.ok) throw new Error("Booking submission failed");
  return response.json();
};

const dayLabel = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

const timeLabel = (slot: string) =>
  new Date(slot).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });

export const BookingSection = () => {
  const audit = useAuditResult();
  const [days, setDays] = useState<string[]>([]);
  const [slotsByDay, setSlotsByDay] = useState<SlotMap>({});
  const [activeDay, setActiveDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [booked, setBooked] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const now = Date.now();
        const data = await fetchCalendarFreeSlots(now, now + 30 * 86400000);
        if (cancelled) return;
        const available = Object.entries(data)
          .filter(([, v]) => (v?.slots?.length ?? 0) > 0)
          .sort(([a], [b]) => a.localeCompare(b));
        setSlotsByDay(data);
        setDays(available.map(([d]) => d));
        setActiveDay(available[0]?.[0] ?? null);
      } catch {
        if (!cancelled) setError("Couldn't load times right now.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const daySlots = useMemo(
    () => (activeDay ? (slotsByDay[activeDay]?.slots ?? []) : []),
    [activeDay, slotsByDay],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!slot) {
      setError("Pick a time first.");
      return;
    }
    setSubmitting(true);
    setError(null);
    const trimmed = name.trim();
    const firstSpace = trimmed.indexOf(" ");
    const firstName =
      firstSpace === -1 ? trimmed : trimmed.slice(0, firstSpace);
    const lastName = firstSpace === -1 ? "" : trimmed.slice(firstSpace + 1);

    // The audit and its research brief ride along with the booking so the team
    // arrives at the session with the findings already researched and checked.
    const brief = audit ? buildResearchBrief(audit) : null;
    const notes = brief
      ? brief.bookingNotes
      : "Free Growth Audit session — booked from My Growth Monster page. No audit attached: run intake research before the call.";

    try {
      await submitCalendarBooking({
        firstName,
        lastName,
        email: email.trim(),
        phone: phone.trim(),
        selectedSlot: slot,
        notes,
      });

      postTrackingEvent({
        type: "external_form_submission",
        timestamp: Date.now(),
        formId: "my-growth-monster-audit-booking",
        formData: {
          first_name: firstName,
          last_name: lastName,
          email: email.trim(),
          phone: phone.trim(),
          booked_slot: slot,
          ...(audit
            ? {
                audit_health_score: `${audit.overall}/100`,
                audit_health: audit.health.label,
                audit_bottleneck: auditFocusLine(audit),
                audit_secondary: audit.secondaryLabels.length
                  ? audit.secondaryLabels.join(", ")
                  : "None",
                audit_fix_first: audit.fixes[0],
                audit_answers: Object.entries(audit.answerLabels)
                  .map(([layerLabel, answer]) => `${layerLabel}: ${answer}`)
                  .join(" | "),
                research_status:
                  "Queued — agent research, then QC/QA before the session",
                research_brief: brief?.crmSummary ?? "",
              }
            : {
                research_status:
                  "No audit attached — intake research required before the session",
              }),
        },
        formLabels: {
          first_name: "First Name",
          last_name: "Last Name",
          email: "Email Address",
          phone: "Phone / Mobile Number",
          booked_slot: "Booked Slot",
          audit_health_score: "Audit Health Score",
          audit_health: "Audit Health",
          audit_bottleneck: "Audit Bottleneck",
          audit_secondary: "Audit Secondary Constraints",
          audit_fix_first: "Audit Fix First",
          audit_answers: "Audit Answers",
          research_status: "Research Status",
          research_brief: "Pre-Session Research Brief",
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
            ? `Growth Audit Session Booked (${auditFocusShort(audit)})`
            : "Growth Audit Session Booked",
        },
      });

      setBooked(slot);
    } catch {
      setError("That time didn't go through. Please try another slot.");
    } finally {
      setSubmitting(false);
    }
  };

  if (booked) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-primary/30 bg-card p-8 text-center shadow-2xl md:p-10">
        <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-primary" />
        <h3 className="mb-2 text-2xl font-bold text-foreground font-display">
          Your audit session is booked
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {dayLabel(booked.slice(0, 10))} at {timeLabel(booked)} (
          {getBrowserTimezone()}).{" "}
          {audit
            ? `Your audit and the ${auditFocusShort(audit).toLowerCase()} research brief are attached — the agents research, we QC/QA the findings, and you walk in to the session with the plan ready.`
            : "We'll email your intake form before we meet."}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-border/60 bg-card p-7 shadow-2xl md:p-9">
      <div className="mb-6 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          <CalendarClock className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground font-display md:text-2xl">
            Book your free Growth Audit session
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            One hour, live with our team. We walk the bottleneck with you and
            map the machine we'd build to remove it.
          </p>
          {audit && (
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Audit attached —{" "}
              {audit.hasBottleneck
                ? audit.bottleneckLabel
                : "no critical bottleneck"}{" "}
              ({audit.overall}/100)
            </p>
          )}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-10 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-primary" />
          Loading available times…
        </div>
      ) : days.length === 0 ? (
        <p className="py-6 text-sm text-muted-foreground">
          No times are open in the next 30 days. Email us and we'll find one.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Label className="mb-2 block text-sm font-semibold">
              Pick a day
            </Label>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {days.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    setActiveDay(d);
                    setSlot(null);
                  }}
                  className={
                    d === activeDay
                      ? "shrink-0 rounded-xl border-2 border-primary bg-primary/10 px-3 py-2 text-xs font-semibold text-primary"
                      : "shrink-0 rounded-xl border border-border/60 bg-secondary/5 px-3 py-2 text-xs font-medium text-muted-foreground hover:border-primary/40"
                  }
                >
                  {dayLabel(d)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="mb-2 block text-sm font-semibold">
              Pick a time
            </Label>
            <div className="flex flex-wrap gap-2">
              {daySlots.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSlot(s);
                    setError(null);
                  }}
                  className={
                    s === slot
                      ? "rounded-lg border-2 border-primary bg-primary/10 px-3 py-2 text-xs font-semibold text-primary"
                      : "rounded-lg border border-border/60 bg-secondary/5 px-3 py-2 text-xs font-medium text-muted-foreground hover:border-primary/40"
                  }
                >
                  {timeLabel(s)}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Times shown in {getBrowserTimezone()}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="bk-name" className="text-sm font-semibold">
                Full Name
              </Label>
              <Input
                id="bk-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Smith"
                required
                className="rounded-lg bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="bk-phone" className="text-sm font-semibold">
                Phone
              </Label>
              <Input
                id="bk-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                required
                className="rounded-lg bg-background"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="bk-email" className="text-sm font-semibold">
              Email Address
            </Label>
            <Input
              id="bk-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              required
              className="rounded-lg bg-background"
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="w-full rounded-full py-6 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))] transition-all hover:shadow-[0_0_40px_-5px_hsl(var(--primary))]"
          >
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Booking…
              </>
            ) : (
              <>
                Confirm my free session
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Free, no
              obligation
            </span>
            <span className="flex items-center gap-1.5">
              <Video className="h-3.5 w-3.5 text-primary" /> Live video session
            </span>
          </div>
        </form>
      )}
    </div>
  );
};

export const BookingSectionWrapper = () => (
  <section
    id="book-session"
    className="scroll-mt-24 border-b border-border/40 bg-secondary/5 py-16 md:py-24"
  >
    <div className="container mx-auto max-w-6xl px-4">
      <div className="mb-10 text-center">
        <span className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
          <CalendarClock className="mr-2 h-3.5 w-3.5" /> Or book a session
        </span>
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-display md:text-4xl">
          Talk it through with{" "}
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            our team
          </span>
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Prefer a conversation to a quiz? Pick a time and we'll diagnose the
          bottleneck live — and you keep the plan either way.
        </p>
      </div>
      <BookingSection />
    </div>
  </section>
);
