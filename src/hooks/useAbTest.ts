import { useEffect, useState } from "react";
import {
  AbTestConfig,
  AbTestVariant,
  pickVariant,
  trackAbEvent,
} from "@/lib/abTest";

/**
 * Hook that buckets the current visitor into an A/B test variant,
 * fires an impression event once, and returns the chosen variant.
 *
 * When the test is disabled, the control variant is returned and no
 * impression event is fired.
 */
export function useAbTest(config: AbTestConfig): {
  variant: AbTestVariant | null;
  ready: boolean;
} {
  const [variant, setVariant] = useState<AbTestVariant | null>(null);

  useEffect(() => {
    if (!config.enabled) {
      setVariant(config.variants[0]);
      return;
    }

    const chosen = pickVariant(config);
    setVariant(chosen);

    // Fire one impression per visitor per test per session.
    const impressionKey = `gm_ab_impression_${config.name}`;
    try {
      if (!sessionStorage.getItem(impressionKey)) {
        trackAbEvent(config, chosen, "impression");
        sessionStorage.setItem(impressionKey, "1");
      }
    } catch {
      // ignore
    }
  }, [config]);

  return { variant, ready: variant != null };
}
