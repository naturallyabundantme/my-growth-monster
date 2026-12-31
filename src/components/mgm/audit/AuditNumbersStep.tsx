import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertTriangle } from "lucide-react";

export type NumberKey =
  "enquiries" | "booked" | "showed" | "won" | "wrongFit" | "jobValue";

const FIELDS: { key: NumberKey; label: string; hint: string }[] = [
  { key: "enquiries", label: "Enquiries", hint: "Calls, forms, messages" },
  {
    key: "booked",
    label: "Booked",
    hint: "Calls, quotes or site visits booked",
  },
  {
    key: "showed",
    label: "Showed up",
    hint: "Bookings that actually happened",
  },
  { key: "won", label: "Became customers", hint: "Jobs won or sales made" },
  {
    key: "wrongFit",
    label: "Wrong-fit enquiries",
    hint: "Optional · couldn't buy or not your work",
  },
  {
    key: "jobValue",
    label: "Average job value (A$)",
    hint: "Optional · what a typical customer spends",
  },
];

interface Props {
  values: Partial<Record<NumberKey, string>>;
  onChange: (key: NumberKey, value: string) => void;
}

const toNum = (v?: string) => (v && v.trim() !== "" ? Number(v) : undefined);

export const AuditNumbersStep = ({ values, onChange }: Props) => {
  const e = toNum(values.enquiries);
  const b = toNum(values.booked);
  const s = toNum(values.showed);
  const w = toNum(values.won);
  const mismatch =
    (e !== undefined && b !== undefined && b > e) ||
    (b !== undefined && s !== undefined && s > b) ||
    (s !== undefined && w !== undefined && w > s);

  return (
    <div>
      <p className="mb-6 text-sm text-muted-foreground">
        Rough numbers from last month are fine. Leave a box blank if you don't
        know it. Not knowing is a finding too.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.key} className="space-y-1.5">
            <Label htmlFor={`audit-${f.key}`} className="text-sm font-semibold">
              {f.label}
            </Label>
            <Input
              id={`audit-${f.key}`}
              type="number"
              inputMode="numeric"
              min={0}
              placeholder="e.g. 40"
              value={values[f.key] ?? ""}
              onChange={(ev) => onChange(f.key, ev.target.value)}
            />
            <p className="text-xs text-muted-foreground">{f.hint}</p>
          </div>
        ))}
      </div>
      {mismatch && (
        <p className="mt-4 flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-foreground">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          Each number should be the same or smaller than the one before it
          (enquiries → booked → showed up → customers).
        </p>
      )}
    </div>
  );
};
