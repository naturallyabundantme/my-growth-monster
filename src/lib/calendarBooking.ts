import { getTrackingSessionId } from "@/lib/tracking";

/* Native booking for the A$997 Comprehensive Growth Audit calendar. */
export const AUDIT_CALENDAR_ID = "Sr0UCbpe6xMsgpaC42A8";
export const LOCATION_ID = "uDrkCUWr9CIY1iBpi0Qc";

const BOOKING_API_URL = "https://backend.leadconnectorhq.com";
const VIBE_API_URL = "https://backend.leadconnectorhq.com/vibe-ai";

export type FreeSlots = Record<string, { slots: string[] }>;

type BookingPayload = {
  firstName: string;
  lastName: string;
  email: string;
  selectedSlot: string;
  phone?: string;
  companyName?: string;
  website?: string;
  notes?: string;
};

export const getBrowserTimezone = () =>
  Intl.DateTimeFormat().resolvedOptions().timeZone;

const DAY_MS = 24 * 60 * 60 * 1000;

export const fetchAuditSlots = async (days = 21): Promise<FreeSlots> => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startDate = Math.max(Date.now(), today.getTime());
  const endDate = startDate + Math.min(days, 31) * DAY_MS;
  const params = new URLSearchParams({
    startDate: String(startDate),
    endDate: String(endDate),
    timezone: getBrowserTimezone(),
  });
  const res = await fetch(
    `${BOOKING_API_URL}/calendars/${AUDIT_CALENDAR_ID}/free-slots?${params}`,
  );
  if (!res.ok) throw new Error("Failed to fetch calendar availability");
  const data = (await res.json()) as FreeSlots & { traceId?: unknown };
  const clean: FreeSlots = {};
  for (const [k, v] of Object.entries(data)) {
    if (
      v &&
      typeof v === "object" &&
      Array.isArray((v as { slots?: unknown }).slots)
    ) {
      clean[k] = v as { slots: string[] };
    }
  }
  return clean;
};

export const submitAuditBooking = async (payload: BookingPayload) => {
  const res = await fetch(`${VIBE_API_URL}/booking/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      locationId: LOCATION_ID,
      calendarId: AUDIT_CALENDAR_ID,
      selectedTimezone: getBrowserTimezone(),
      sessionId: getTrackingSessionId(),
      customFields: [],
    }),
  });
  if (!res.ok) throw new Error("Booking submission failed");
  return res.json();
};
