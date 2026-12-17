import { CalendarClock, RefreshCw } from "lucide-react";
import { SUBMIT_FAILED_MESSAGE } from "@/lib/tracking";

interface SubmitFallbackProps {
  // Re-run the submission with the details still held in the form.
  onRetry?: () => void;
  className?: string;
}

// Shown when a submission could not reach the CRM. The visitor is told nothing
// was saved and is given a second route (book the audit session directly) so a
// failed request never becomes a silent lost lead.
export const SubmitFallback = ({
  onRetry,
  className = "",
}: SubmitFallbackProps) => (
  <div
    role="alert"
    className={`mt-4 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-left ${className}`}
  >
    <p className="text-xs font-semibold text-destructive">
      {SUBMIT_FAILED_MESSAGE}
    </p>
    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
      Your answers are still in this form. Try again, or book a Growth Audit
      session and we'll take your details there instead.
    </p>
    <div className="mt-3 flex flex-wrap items-center gap-2.5">
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Try again
        </button>
      )}
      <a
        href="/#book-session"
        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <CalendarClock className="h-3.5 w-3.5" /> Book a Growth Audit session
      </a>
    </div>
  </div>
);

export default SubmitFallback;
