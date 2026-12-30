/**
 * GA4 helpers for the public marketing site.
 *
 * The measurement ID is public. Hits are sent only from a production build
 * served on the live hostnames. Local, preview, and any other host stay silent.
 *
 * Page views: this property has Enhanced Measurement history events enabled,
 * but Next.js App Router keeps its own history.pushState wrapper, so those
 * automatic history page_views are unreliable here. We turn off the config
 * page_view and send exactly one manual page_view per route instead.
 *
 * User-provided data: the Google tag is configured to auto-detect emails,
 * phones, and addresses. We turn that off in the snippet so form fields are
 * never collected.
 */

export const GA_MEASUREMENT_ID = "G-059W0D69HM";

const ALLOWED_HOSTS = new Set(["callmegonejunk.com", "www.callmegonejunk.com"]);

const PII_PARAM =
  /^(name|full_?name|first_?name|last_?name|phone|tel|mobile|email|e-?mail|address|street|city|message|description|details|zip|postal|photo|file)$/i;

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;

type GtagFn = {
  (...args: unknown[]): void;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
    __cmgGaPageLocation?: string;
  }
}

export function isAnalyticsHost(hostname: string): boolean {
  return ALLOWED_HOSTS.has(hostname.toLowerCase());
}

/** True only in a production browser session on the live domain. */
export function analyticsEnabled(): boolean {
  return (
    process.env.NODE_ENV === "production" &&
    typeof window !== "undefined" &&
    isAnalyticsHost(window.location.hostname)
  );
}

function looksLikePii(value: string): boolean {
  if (EMAIL_RE.test(value)) return true;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15 && /^[\d\s()+.-]+$/.test(value);
}

/**
 * Page URL reported to GA: origin + path + safe query, never a hash.
 * Drops query keys/values that look like names, phones, emails, or form fields.
 */
export function sanitizedPageLocation(href: string = typeof window !== "undefined" ? window.location.href : ""): string {
  try {
    const url = new URL(href);
    const kept = new URLSearchParams();
    url.searchParams.forEach((value, key) => {
      if (PII_PARAM.test(key) || looksLikePii(key) || looksLikePii(value)) return;
      kept.append(key, value);
    });
    const search = kept.toString();
    return `${url.origin}${url.pathname}${search ? `?${search}` : ""}`;
  } catch {
    return href.split("#")[0] ?? href;
  }
}

/** Queue gtag commands even before gtag.js finishes loading. */
export function ensureGtag(): GtagFn | null {
  if (!analyticsEnabled()) return null;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // gtag.js expects the Arguments object, not a rest array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  return window.gtag;
}

function trackEvent(name: string) {
  const gtag = ensureGtag();
  if (!gtag) return;
  gtag("event", name, {
    page_location: sanitizedPageLocation(),
  });
}

let lastPageViewLocation = "";

/** One page_view per distinct sanitized URL. Hash-only changes are ignored. */
export function trackPageView() {
  const gtag = ensureGtag();
  if (!gtag) return;
  const page_location = sanitizedPageLocation();
  if (page_location === lastPageViewLocation) return;
  lastPageViewLocation = page_location;
  let page_path = "/";
  try {
    const url = new URL(page_location);
    page_path = `${url.pathname}${url.search}`;
  } catch {
    /* keep default */
  }
  gtag("event", "page_view", {
    page_location,
    page_path,
    page_title: document.title,
  });
}

export function trackPhoneCallClick() {
  trackEvent("phone_call_click");
}

export function trackTextClick() {
  trackEvent("text_click");
}

/** Fire once after submitQuote reports a real success. Never include form fields. */
export function trackGenerateLead() {
  trackEvent("generate_lead");
}
