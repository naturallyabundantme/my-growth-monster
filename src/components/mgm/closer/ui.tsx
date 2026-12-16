import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const Chip = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      "rounded-full border px-3.5 py-2 text-xs font-medium transition-all",
      active
        ? "border-primary bg-primary/10 text-primary"
        : "border-border/60 bg-secondary/5 text-muted-foreground hover:border-primary/40 hover:text-foreground",
    )}
  >
    {children}
  </button>
);

export const RecapRow = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => (
  <div className="rounded-xl border border-border/60 bg-secondary/5 px-4 py-3">
    <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
      {label}
    </dt>
    <dd className="mt-1 text-sm font-medium leading-relaxed text-foreground">
      {value || "—"}
    </dd>
  </div>
);
