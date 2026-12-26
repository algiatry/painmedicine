"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { analyticsUrl } from "@/lib/analyticsPrivacy";
import { reportReferral } from "@/lib/analytics";

function beforeSend(event: BeforeSendEvent) {
  const url = analyticsUrl(event.url, window.location.href);
  if (url === null) return null;
  // Wait for the first counted page view: by then this filter is active, so
  // the referral event cannot skip it.
  if (event.type === "pageview") queueMicrotask(reportReferral);
  return { ...event, url };
}

export default function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
