"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { analyticsUrl } from "@/lib/analyticsPrivacy";

function beforeSend(event: BeforeSendEvent) {
  const url = analyticsUrl(event.url, window.location.href);
  return url === null ? null : { ...event, url };
}

export default function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
