import { activeArtwork } from "./heroPilot";

// During client navigation the event and current page may differ.
const privatePage = /^\/(?:pain-toolkit|pain-relief-today|pain-relief-by-situation)\/?$/;

export function analyticsUrl(eventUrl: string, currentUrl: string, artwork = activeArtwork) {
  const current = new URL(currentUrl);
  const url = new URL(eventUrl, current.origin);
  if (url.origin !== current.origin) return null;
  if (privatePage.test(url.pathname) || privatePage.test(current.pathname)) return null;
  // Only group an existing homepage view. Never attach a cohort to the next
  // page, to a search, or to the browser URL. Discard queries and fragments.
  if (url.origin === current.origin && url.pathname === "/" && current.pathname === "/") {
    const variant = artwork();
    return url.origin + (variant ? "/home/" + variant : "/");
  }
  // Strip query strings and any internal search rewrite path.
  return /^\/search(?:\/|$)/.test(url.pathname) ? url.origin + "/search" : eventUrl.split(/[?#]/, 1)[0];
}
