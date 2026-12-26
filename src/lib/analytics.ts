import { track } from "@vercel/analytics";
import { classifyReferral, type Referral } from "./referral";

/**
 * The only file that sends custom events, so changing vendor happens here.
 * SiteAnalytics filters every event through analyticsUrl(), which drops
 * anything sent from the toolkit or the situation picker.
 */
export function trackEvent(name: string, properties?: Record<string, string>) {
  track(name, properties);
}

// Read once per page load and held in memory. Nothing is stored in the browser.
const referral: Referral = typeof window === "undefined"
  ? { channel: "other" }
  : classifyReferral(document.referrer, window.location.href);

let reported = false;

/** Count an AI or search arrival once. */
export function reportReferral() {
  if (reported) return;
  reported = true;
  if (referral.channel === "other") return;
  trackEvent(referral.channel === "ai" ? "ai_referral" : "search_referral", { engine: referral.engine });
}

/** A high-intent action, labeled with the broad channel that led to the visit. */
export function trackConversion(name: "diary_download" | "checklist_used", properties?: Record<string, string>) {
  trackEvent(name, { ...properties, channel: referral.channel });
}
