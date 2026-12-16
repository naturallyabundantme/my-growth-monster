import { useCallback } from "react";
import { AbTestConfig, AbTestVariant, trackAbEvent } from "@/lib/abTest";

/**
 * Returns a handler that fires a "conversion" event for the given A/B test
 * variant, tagged with the CTA label that was clicked.
 *
 * Use it on the CTAs you want to measure as conversions (e.g. the hero
 * "Book a Growth Audit" button).
 */
export function useAbConversion(
  config: AbTestConfig,
  variant: AbTestVariant | null,
) {
  return useCallback(
    (conversionLabel: string) => {
      if (!config.enabled || !variant) return;
      trackAbEvent(config, variant, "conversion", conversionLabel);
    },
    [config, variant],
  );
}
