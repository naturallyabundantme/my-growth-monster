import { useCallback, useEffect, useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SlotPicker } from "@/components/mgm/booking/SlotPicker";
import {
  BookingDetailsForm,
  type BookingDetails,
} from "@/components/mgm/booking/BookingDetailsForm";
import {
  fetchAuditSlots,
  submitAuditBooking,
  type FreeSlots,
} from "@/lib/calendarBooking";
import { SUBMIT_FAILED_MESSAGE } from "@/lib/tracking";

const STEPS = [
  { icon: CalendarClock, label: "Pick a time" },
  { icon: CreditCard, label: "Your details" },
  { icon: FileCheck2, label: "Confirmed" },
];

type Stage = "time" | "details" | "done";

const slotLabel = (iso: string) =>
  new Date(iso).toLocaleString([], {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
  });

export const PaidAuditBooking = () => {
  const [slots, setSlots] = useState<FreeSlots | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [stage, setStage] = useState<Stage>("time");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    setLoadError(false);
    fetchAuditSlots()
      .then(setSlots)
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(load, [load]);

  const handleSubmit = async (d: BookingDetails) => {
    if (!slot) return;
    setSubmitting(true);
    setSubmitError(false);
    try {
      await submitAuditBooking({
        firstName: d.firstName.trim(),
        lastName: d.lastName.trim(),
        email: d.email.trim(),
        phone: d.phone.trim() || undefined,
        companyName: d.companyName.trim() || undefined,
        website: d.website.trim() || undefined,
        notes: d.notes.trim() || undefined,
        selectedSlot: slot,
      });
      setStage("done");
    } catch (err) {
      console.error("[audit-booking] submission failed", err);
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const stepIndex = stage === "time" ? 0 : stage === "details" ? 1 : 2;

  return (
    <div
      id="book-session"
      className="mt-10 scroll-mt-24 overflow-hidden rounded-3xl border border-border/60 bg-card shadow-xl"
    >
      <div className="border-b border-border/60 bg-secondary/5 p-6 md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
              <CalendarClock className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                Book your audit
              </p>
              <h3 className="font-display text-xl font-bold text-foreground md:text-2xl">
                Comprehensive Growth Audit · A$997
              </h3>
            </div>
          </div>
          <ol className="flex flex-wrap gap-2">
            {STEPS.map((s, i) => (
              <li
                key={s.label}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${
                  i <= stepIndex
                    ? "border-primary/40 bg-primary/10 text-foreground"
                    : "border-border/60 bg-card text-muted-foreground"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[0.65rem] font-bold ${
                    i <= stepIndex
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {i + 1}
                </span>
                {s.label}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="p-6 md:p-8">
        {stage === "time" && (
          <>
            <SlotPicker
              slots={slots}
              loading={loading}
              error={loadError}
              onRetry={load}
              day={day}
              onDay={(d) => {
                setDay(d);
                setSlot(null);
              }}
              slot={slot}
              onSlot={setSlot}
            />
            <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row">
              <p className="text-sm text-muted-foreground">
                {slot ? (
                  <>
                    Selected:{" "}
                    <span className="font-semibold text-foreground">
                      {slotLabel(slot)}
                    </span>
                  </>
                ) : (
                  "Choose a day and time to continue."
                )}
              </p>
              <Button
                size="lg"
                disabled={!slot}
                onClick={() => setStage("details")}
                className="rounded-full px-8 font-semibold"
              >
                Continue
              </Button>
            </div>
          </>
        )}

        {stage === "details" && slot && (
          <div className="mx-auto max-w-2xl">
            <BookingDetailsForm
              slotLabel={slotLabel(slot)}
              submitting={submitting}
              onBack={() => setStage("time")}
              onSubmit={handleSubmit}
            />
            {submitError && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm"
              >
                <p className="font-semibold text-destructive">
                  {SUBMIT_FAILED_MESSAGE}
                </p>
                <p className="mt-1 text-muted-foreground">
                  Your details are still in the form. Please try again, or pick
                  another time if this one has just been taken.
                </p>
              </div>
            )}
          </div>
        )}

        {stage === "done" && slot && (
          <div className="mx-auto max-w-xl py-6 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <h4 className="font-display text-2xl font-bold text-foreground">
              Your audit is booked
            </h4>
            <p className="mt-2 text-foreground">{slotLabel(slot)}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A confirmation is on its way to your inbox. We'll send the A$997
              invoice and the access checklist before your audit, so we can look
              at your real accounts and numbers.
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border/60 bg-secondary/5 px-6 py-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5 text-primary" /> Your details stay
          private
        </span>
        <span>All prices AUD, no GST added</span>
        <span>Credited to month 1 if you start within 30 days</span>
      </div>
    </div>
  );
};
