"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// Keep full-page search terms out of analytics URLs, including filter and page changes.
function stripSearchQuery(event: BeforeSendEvent) {
  const url = new URL(event.url, window.location.origin);
  if (url.pathname !== "/search") return event;
  return { ...event, url: url.origin + url.pathname };
}

export default function SiteAnalytics() {
  return <Analytics beforeSend={stripSearchQuery} />;
}
