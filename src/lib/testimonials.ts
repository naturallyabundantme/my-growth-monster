/**
 * Single source of truth for client proof (logos + testimonials).
 *
 * Rules before anything is added here:
 * - Quotes are verbatim and approved by the person. No marketer-written quotes.
 * - Names, roles and company labels are accurate and approved.
 * - Logos are real and used with permission.
 * - No outcome is claimed that the testimonial itself doesn't state.
 *   No client has completed a full managed-system install yet.
 * Where we hold a video but no approved transcript, show the video only.
 */

export interface ClientLogo {
  src: string;
  alt: string;
  /** Optional height override — for very wide lockups that would otherwise
      dominate the strip. Defaults to h-8 md:h-10. */
  className?: string;
}

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    // First National Real Estate Moreton — logo supplied by the office
    // (firstnationalmoreton.com.au), used with permission. The lockup is
    // 9:1, so it runs shorter than the square-ish marks beside it.
    src: "https://vibe.filesafe.space/1797406855886078559/assets/89dc06b5-64a5-4747-a444-1a346bb8caaf.png",
    alt: "First National Real Estate Moreton",
    className: "h-6 md:h-7",
  },
  {
    src: "https://vibe.filesafe.space/1797406855886078559/attachments/134f705e-1497-49a0-94d6-638d3e3bbf9a.png",
    alt: "BuyIt4U",
  },
  {
    src: "https://vibe.filesafe.space/1797406855886078559/attachments/d4d5ca77-92d9-4ece-b67b-b37e84f72fb3.png",
    alt: "Kraft People",
  },
  {
    src: "https://vibe.filesafe.space/1797406855886078559/attachments/1dba6563-c1b3-4ca2-8c01-6c792c697e3c.png",
    alt: "The Off-Grid Shop",
  },
  {
    src: "https://vibe.filesafe.space/1797406855886078559/attachments/ecdced79-6dfa-4cb0-b196-cd041f032ede.png",
    alt: "Mi Co",
  },
  {
    src: "https://assets.cdn.filesafe.space/lUf1CSM3REFIgrILaL01/media/674d11ae3956652676c93581.png",
    alt: "Entice Digital Marketing",
  },
  {
    src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/776fb6ad-6f30-49a9-9b75-62737b8f449e.png",
    alt: "Ray White",
  },
];

/** Clients we have no real logo file for — shown as plain text, no logo styling. */
export const CLIENT_NAMES_TEXT_ONLY: string[] = ["Launcha"];

export interface Testimonial {
  name: string;
  company?: string;
  initials: string;
  quote?: string;
  video?: { src: string; poster: string };
}

/* Mirrors the testimonials on growthmonster.app (31 Dec 2026), except
   Cheyne Kilburn's review, which praises "Kushner" rather than Growth Monster
   and was removed from Growth Monster proof on 17 Dec 2026. */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Anna Woodley",
    company: "Entice Digital Marketing",
    initials: "AW",
    video: {
      src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f95ed6eaf8d2b.mp4",
      poster:
        "https://vibe.filesafe.space/1797392340012962990/assets/3aa95071-9f25-44af-8bbb-eb27c83145fc.png",
    },
  },
  {
    name: "Santosh",
    company: "Entrepreneur",
    initials: "SK",
    video: {
      src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447a3b05e73b2a129ef.mp4",
      poster:
        "https://vibe.filesafe.space/1797392340012962990/assets/578f0bc8-ac92-4e77-ae74-00be3d36b0c8.png",
    },
  },
  {
    name: "Reisha Terene",
    company: "Coaching client",
    initials: "RT",
    quote:
      "Hi Josh, When we first started these sessions I was still very much caught up in the reactiveness... I accept that I am 100% in control of how I allow events, comments, external factors & internal fear-based thinking create my reality/experience... Thanks to you Josh & your willingness to listen without judgement & grounding through simple strategies & ways of thinking that have assisted me in getting to the place that I am.",
  },
  {
    name: "Reisha Terene",
    company: "Coaching client",
    initials: "RT",
    video: {
      src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f954816af8d2d.mp4",
      poster:
        "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/668784478f5b12fabdfb6842.png",
    },
  },
  {
    name: "Marnie Ndour",
    company: "SpaDigitals",
    initials: "MN",
    video: {
      src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447789b902a06ab2882.mp4",
      poster:
        "https://vibe.filesafe.space/1797392340012962990/assets/ff1e7229-7120-4ed5-b5e2-3b2acb0ae19c.png",
    },
  },
  {
    name: "Milo",
    company: "Mi Co. Design & Drafting",
    initials: "ML",
    video: {
      src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/d8eb103f-d691-4eeb-af78-044ef22a4738.mp4",
      poster:
        "https://vibe.filesafe.space/1777526272359360677/attachments/0069cd14-b43c-4407-bd7f-1d07a5e7d5f0.png",
    },
  },
  {
    name: "Ann-Maree",
    company: "SelectWise Property Group",
    initials: "AM",
    quote:
      "Prachi and the Growth Monster team were exceptional to work with. They immediately stepped in to create a key marketing document I required within an extremely tight timeframe. Despite the 24-hour turnaround request, the final proposal was delivered to a very high professional standard, aligned perfectly with my current branding and marketing direction, and met the brief exactly as requested. I truly appreciated the responsiveness, attention to detail, and efficiency of the entire GM team. Thank you for delivering such a polished result so quickly.",
  },
  {
    // Approved by Daniel, 16 Dec 2026.
    name: "Daniel Fuerst",
    company: "NeuralScoops",
    initials: "DF",
    quote:
      "Josh has already been super helpful - I highly recommend reaching out",
  },
  {
    name: "Lainie",
    company: "Success Session",
    initials: "LA",
    quote: "Very informative and knowledgeable.",
  },
];
