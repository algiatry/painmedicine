// Ignore toolkit events even during client navigation, when the two paths may differ.
export function analyticsUrl(eventUrl: string, currentUrl: string) {
  const current = new URL(currentUrl);
  const url = new URL(eventUrl, current.origin);
  const toolkit = /^\/pain-toolkit\/?$/;
  if (toolkit.test(url.pathname) || toolkit.test(current.pathname)) return null;
  // Strip query strings and any internal search rewrite path.
  return /^\/search(?:\/|$)/.test(url.pathname) ? url.origin + "/search" : eventUrl;
}
