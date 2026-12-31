import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

export interface BookingDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  website: string;
  notes: string;
}

const EMPTY: BookingDetails = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  companyName: "",
  website: "",
  notes: "",
};

interface BookingDetailsFormProps {
  slotLabel: string;
  submitting: boolean;
  onBack: () => void;
  onSubmit: (details: BookingDetails) => void;
}

const FIELDS: {
  key: keyof BookingDetails;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}[] = [
  {
    key: "firstName",
    label: "First name",
    required: true,
    autoComplete: "given-name",
  },
  {
    key: "lastName",
    label: "Last name",
    required: true,
    autoComplete: "family-name",
  },
  {
    key: "email",
    label: "Email",
    type: "email",
    required: true,
    autoComplete: "email",
  },
  {
    key: "phone",
    label: "Mobile",
    type: "tel",
    required: true,
    autoComplete: "tel",
  },
  {
    key: "companyName",
    label: "Business name",
    required: true,
    autoComplete: "organization",
  },
  { key: "website", label: "Website", type: "url", autoComplete: "url" },
];

export const BookingDetailsForm = ({
  slotLabel,
  submitting,
  onBack,
  onSubmit,
}: BookingDetailsFormProps) => {
  const [d, setD] = useState<BookingDetails>(EMPTY);
  const set = (k: keyof BookingDetails, v: string) =>
    setD((prev) => ({ ...prev, [k]: v }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(d);
      }}
      className="space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Your audit:</span> {slotLabel}
        </p>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Change time
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.key} className="space-y-1.5">
            <Label htmlFor={`audit-${f.key}`}>
              {f.label}
              {!f.required && (
                <span className="ml-1 font-normal text-muted-foreground">
                  (optional)
                </span>
              )}
            </Label>
            <Input
              id={`audit-${f.key}`}
              type={f.type ?? "text"}
              required={f.required}
              autoComplete={f.autoComplete}
              value={d[f.key]}
              onChange={(e) => set(f.key, e.target.value)}
              className="h-11 rounded-xl"
            />
          </div>
        ))}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="audit-notes">
          What's the biggest thing slowing growth right now?
          <span className="ml-1 font-normal text-muted-foreground">
            (optional)
          </span>
        </Label>
        <Textarea
          id="audit-notes"
          rows={3}
          value={d.notes}
          onChange={(e) => set("notes", e.target.value)}
          className="rounded-xl"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        className="w-full rounded-full py-6 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))]"
      >
        {submitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Booking your
            audit…
          </>
        ) : (
          <>
            Confirm my audit time <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
};
