import type { SearchEntry } from "./search";

let pending: Promise<SearchEntry[]> | undefined;

export function fetchEntries() {
  return pending ??= fetch("/search-index.json").then(response => {
    if (!response.ok) throw new Error(String(response.status));
    return response.json() as Promise<SearchEntry[]>;
  });
}

// Release the raw entries once the dialog takes ownership. It caches the
// prepared index separately and can request fresh data after a failure.
export function takeEntries() {
  const entries = fetchEntries();
  pending = undefined;
  return entries;
}
