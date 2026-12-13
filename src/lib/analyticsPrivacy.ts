// Ignore toolkit events even during client navigation, when the two paths may differ.
export function analyticsUrl(eventUrl: string, currentUrl: string) {
  const current = new URL(currentUrl);
  const url = new URL(eventUrl, current.origin);
  const toolkit = /^\/pain-toolkit\/?$/;
  if (toolkit.test(url.pathname) || toolkit.test(current.pathname)) return null;
  return url.pathname === "/search" ? url.origin + url.pathname : eventUrl;
}
