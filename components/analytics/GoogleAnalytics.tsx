"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import {
  GA_MEASUREMENT_ID,
  analyticsEnabled,
  ensureGtag,
  sanitizedPageLocation,
  trackPageView,
  trackPhoneCallClick,
  trackTextClick,
} from "@/lib/analytics";

function subscribeToHost() {
  return () => {};
}

function getAnalyticsEnabledSnapshot() {
  return analyticsEnabled();
}

function getAnalyticsEnabledServerSnapshot() {
  return false;
}

/**
 * Loads GA4 only after we know the page is a production view of the live host.
 * Server render stays free of the tag, and local/preview hosts never download gtag.js.
 */
export function GoogleAnalytics() {
  const pathname = usePathname();
  const enabled = useSyncExternalStore(
    subscribeToHost,
    getAnalyticsEnabledSnapshot,
    getAnalyticsEnabledServerSnapshot
  );

  useEffect(() => {
    if (!enabled) return;
    const clean = sanitizedPageLocation();
    window.__cmgGaPageLocation = clean;
    // Keep PII out of the URL the tag will read for the landing page_view.
    if (clean !== `${window.location.origin}${window.location.pathname}${window.location.search}`) {
      const next = `${clean}${window.location.hash}`;
      window.history.replaceState(window.history.state, "", next);
    }
    ensureGtag();
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const clean = sanitizedPageLocation();
    window.__cmgGaPageLocation = clean;
    window.gtag?.("set", {
      page_location: clean,
      page_path: `${window.location.pathname}${new URL(clean).search}`,
    });
    trackPageView();
  }, [enabled, pathname]);

  useEffect(() => {
    if (!enabled) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) trackPhoneCallClick();
      else if (href.startsWith("sms:")) trackTextClick();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [enabled]);

  if (!enabled) return null;

  // gtag.js can emit a page_view as soon as it loads. Set send_page_view
  // false first, then load the library, then config. Route changes send
  // exactly one manual page_view from the effect above.
  const stub = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('set', {
      send_page_view: false,
      allow_enhanced_conversions: false,
      auto_detection_enabled: false
    });
  `;
  const init = `
    gtag('js', new Date());
    gtag('config', '${GA_MEASUREMENT_ID}', {
      send_page_view: false,
      allow_enhanced_conversions: false,
      auto_detection_enabled: false,
      page_location: window.__cmgGaPageLocation || (location.origin + location.pathname + location.search)
    });
  `;

  return (
    <>
      <Script id="google-analytics-stub" strategy="afterInteractive">
        {stub}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {init}
      </Script>
    </>
  );
}
