import { format, parseISO } from "date-fns";
import { Loader2, RefreshCw } from "lucide-react";
import type { FreeSlots } from "@/lib/calendarBooking";
import { getBrowserTimezone } from "@/lib/calendarBooking";

interface SlotPickerProps {
  slots: FreeSlots | null;
  loading: boolean;
  error: boolean;
  onRetry: () => void;
  day: string | null;
  onDay: (day: string) => void;
  slot: string | null;
  onSlot: (slot: string) => void;
}

const timeLabel = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

export const SlotPicker = ({
  slots,
  loading,
  error,
  onRetry,
  day,
  onDay,
  slot,
  onSlot,
}: SlotPickerProps) => {
  if (loading) {
    return (
      <div className="flex min-h-[260px] items-center justify-center gap-2 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin text-primary" /> Loading
        available times…
      </div>
    );
  }
  if (error || !slots) {
    return (
      <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 text-center">
        <p className="text-sm text-muted-foreground">
          We couldn't load the calendar just now.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary"
        >
          <RefreshCw className="h-4 w-4" /> Try again
        </button>
      </div>
    );
  }

  const days = Object.keys(slots)
    .filter((d) => slots[d].slots.length > 0)
    .sort();
  if (days.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-muted-foreground">
        No open times in the next few weeks. Please check back soon.
      </p>
    );
  }
  const activeDay = day && days.includes(day) ? day : days[0];
  const times = slots[activeDay]?.slots ?? [];

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div>
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          1 · Choose a day
        </p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {days.map((d) => {
            const date = parseISO(d);
            const active = d === activeDay;
            return (
              <button
                key={d}
                type="button"
                onClick={() => onDay(d)}
                aria-pressed={active}
                className={`rounded-xl border px-2 py-2.5 text-center transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-md"
                    : "border-border/60 bg-background text-foreground hover:border-primary/50"
                }`}
              >
                <span className="block text-[0.65rem] font-semibold uppercase tracking-wider opacity-80">
                  {format(date, "EEE")}
                </span>
                <span className="block font-display text-lg font-bold leading-tight">
                  {format(date, "d")}
                </span>
                <span className="block text-[0.65rem] opacity-80">
                  {format(date, "MMM")}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          2 · Pick a time · {format(parseISO(activeDay), "EEEE d MMMM")}
        </p>
        <div className="grid max-h-[340px] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3">
          {times.map((t) => {
            const active = t === slot;
            return (
              <button
                key={t}
                type="button"
                onClick={() => onSlot(t)}
                aria-pressed={active}
                className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-md"
                    : "border-border/60 bg-background text-foreground hover:border-primary/50 hover:text-primary"
                }`}
              >
                {timeLabel(t)}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Times shown in your timezone ({getBrowserTimezone()}).
        </p>
      </div>
    </div>
  );
};
