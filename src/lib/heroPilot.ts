import { SITE } from "./site";

// Fixed UTC dates so deployments during the pilot cannot reset the clock.
export const pilotStart = Date.parse("2026-12-17T00:40:00Z");
export const pilotEnd = pilotStart + 45 * 86_400_000;
export type Artwork = "signal" | "synapse";
const key = "pm.hero.d44";

export function inPilot(origin: string, now: number) {
  return origin === SITE.url && now >= pilotStart && now < pilotEnd;
}

export function assignArtwork(storage: Pick<Storage, "getItem" | "setItem">, draw: () => number): Artwork {
  const saved = storage.getItem(key);
  if (saved === "signal" || saved === "synapse") return saved;
  const artwork = draw() < 0.5 ? "signal" : "synapse";
  storage.setItem(key, artwork);
  return artwork;
}

// Share one assignment between the home component and the existing pageview.
// A blocked storage API falls back to the lifetime of the current document.
let assignment: Artwork | undefined;
export function activeArtwork(): Artwork | null {
  if (!inPilot(window.location.origin, Date.now())) return null;
  if (!assignment) {
    try {
      assignment = assignArtwork(window.sessionStorage, Math.random);
    } catch {
      assignment = Math.random() < 0.5 ? "signal" : "synapse";
    }
  }
  return assignment;
}
