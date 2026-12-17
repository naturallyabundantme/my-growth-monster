// Analytics consent gate.
//
// GA4, the Meta Pixel and Microsoft Clarity are only injected after the visitor
// explicitly accepts analytics cookies. Nothing loads on a first visit, and a
// declined choice is remembered so the banner does not nag.

export const CONSENT_STORAGE_KEY = "gm-analytics-consent";

export type ConsentChoice = "granted" | "denied";

const GA_ID = "G-1TYTPFQ6EV";
const META_PIXEL_ID = "3645507485740055";
const CLARITY_ID = "wtsasc1qpe";

export const getConsentChoice = (): ConsentChoice | null => {
  try {
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    return stored === "granted" || stored === "denied" ? stored : null;
  } catch {
    return null;
  }
};

export const setConsentChoice = (choice: ConsentChoice) => {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Storage blocked — the choice simply won't persist.
  }
};

export const clearConsentChoice = () => {
  try {
    localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    // ignore
  }
};

const injectInline = (code: string) => {
  const script = document.createElement("script");
  script.text = code;
  document.head.appendChild(script);
};

let analyticsLoaded = false;

/**
 * Load GA4, the Meta Pixel and Microsoft Clarity. Safe to call repeatedly —
 * the tags are only injected once per page load.
 */
export const loadAnalytics = () => {
  if (analyticsLoaded || typeof window === "undefined") return;
  analyticsLoaded = true;

  // Google Analytics 4
  const gaScript = document.createElement("script");
  gaScript.async = true;
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(gaScript);
  injectInline(
    `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
  );

  // Meta Pixel
  injectInline(
    `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`,
  );

  // Microsoft Clarity
  injectInline(
    `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`,
  );
};
