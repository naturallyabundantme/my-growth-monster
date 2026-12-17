// Meta Pixel event helpers.
//
// The pixel itself is only loaded after the visitor grants analytics consent
// (see src/lib/consent.ts), so every call here is a no-op when consent has been
// declined or the script is blocked by an ad blocker.

type PixelWindow = Window & {
  fbq?: (...args: unknown[]) => void;
};

export const trackPixelEvent = (
  event: string,
  data?: Record<string, unknown>,
) => {
  try {
    (window as PixelWindow).fbq?.("track", event, data);
  } catch {
    // Pixel unavailable — nothing to report.
  }
};

// The conversion ad platforms optimise for: a real lead reached the CRM.
export const trackLead = (source: string) =>
  trackPixelEvent("Lead", { content_name: source });
