// During client navigation the event and current page may differ.
const privatePage = /^\/(?:pain-toolkit|pain-relief-today|pain-relief-by-situation)\/?$/;

export function analyticsUrl(eventUrl: string, currentUrl: string) {
  const current = new URL(currentUrl);
  const url = new URL(eventUrl, current.origin);
  if (privatePage.test(url.pathname) || privatePage.test(current.pathname)) return null;
  // Strip query strings and any internal search rewrite path.
  return /^\/search(?:\/|$)/.test(url.pathname) ? url.origin + "/search" : eventUrl;
}
