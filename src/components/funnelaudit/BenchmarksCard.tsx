import React from "react";
import { Target } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FunnelBenchmarks } from "./types";

const ROWS: [string, keyof FunnelBenchmarks][] = [
  ["Landing page view rate", "targetLandingPageViewRate"],
  ["Opt-in rate", "targetOptInRate"],
  ["VSL watch rate", "targetVslWatchRate"],
  ["VSL → calendar", "targetCalendarViewRate"],
  ["Booking completion", "targetBookingCompletionRate"],
  ["Show-up rate", "targetShowRate"],
  ["Close rate", "targetCloseRate"],
];

interface BenchmarksCardProps {
  benchmarks: FunnelBenchmarks;
  onChange: (next: FunnelBenchmarks) => void;
}

export const BenchmarksCard: React.FC<BenchmarksCardProps> = ({
  benchmarks,
  onChange,
}) => {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-lg">
      <div className="flex items-center gap-2">
        <Target className="w-4 h-4 text-primary" />
        <h2 className="text-base font-extrabold font-display text-foreground">
          Your target benchmarks
        </h2>
      </div>
      <p className="text-xs text-muted-foreground mt-1 mb-4 leading-relaxed">
        These are the conversion targets each step is measured against. The
        defaults are Growth Monster's benchmarks — change them if you have your
        own.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {ROWS.map(([label, key]) => (
          <div
            key={key}
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-border bg-background/40"
          >
            <span className="text-xs font-medium text-muted-foreground">
              {label}
            </span>
            <div className="flex items-center gap-1">
              <Input
                type="number"
                value={benchmarks[key]}
                onChange={(e) =>
                  onChange({
                    ...benchmarks,
                    [key]: Number(e.target.value) || 0,
                  })
                }
                className="w-16 h-7 text-xs font-bold text-right py-0 px-2 bg-background"
              />
              <span className="text-xs text-foreground/70">%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
