"use client";

import { useEffect, useSyncExternalStore } from "react";

const KEY = "painmedicine-reading-preferences";
const CHANGE = "painmedicine:reading-preferences";
let fallback = "";

function readPreferences() {
  try {
    return localStorage.getItem(KEY) ?? fallback;
  } catch {
    return fallback;
  }
}

function subscribe(listener: () => void) {
  window.addEventListener(CHANGE, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(CHANGE, listener);
    window.removeEventListener("storage", listener);
  };
}

export default function ReadingControls({ reader = false }: { reader?: boolean }) {
  const preferences = useSyncExternalStore(subscribe, readPreferences, () => "");
  const size = preferences[0] === "2" ? 2 : preferences[0] === "1" ? 1 : 0;
  const largeText = size > 0;
  const lowGlare = preferences[1] === "1";

  function update(text: number, glare: boolean) {
    fallback = `${text}${Number(glare)}`;
    try {
      localStorage.setItem(KEY, fallback);
    } catch {
      // The controls still work for the current session with storage disabled.
    }
    window.dispatchEvent(new Event(CHANGE));
  }

  useEffect(() => {
    const root = document.documentElement;
    if (size) root.dataset.textSize = size === 2 ? "extra" : "large";
    else delete root.dataset.textSize;
  }, [size]);

  useEffect(() => {
    const root = document.documentElement;
    if (lowGlare) root.dataset.lowGlare = "true";
    else delete root.dataset.lowGlare;
  }, [lowGlare]);

  return (
    <div
      className="no-print flex flex-wrap items-center gap-2 text-sm"
      role="group"
      aria-label="Reading preferences"
    >
      {reader ? (
        <label className="flex flex-wrap items-center gap-2 font-semibold">
          Text size
          <select className="min-h-11 rounded-lg border border-edge bg-surface px-2" value={size}
            onChange={event => update(Number(event.target.value), lowGlare)}>
            <option value={0}>Standard</option>
            <option value={1}>Large</option>
            <option value={2}>Extra large</option>
          </select>
        </label>
      ) : (
        <button
          type="button"
          onClick={() => update(largeText ? 0 : 1, lowGlare)}
          aria-pressed={largeText}
          className={`min-h-11 rounded-md border px-3 py-2 font-medium transition-colors ${
            largeText
              ? "border-brand bg-note text-note-ink"
              : "border-line bg-background text-muted hover:border-brand/50 hover:text-ink"
          }`}
        >
          <span aria-hidden="true">{largeText ? "✓ " : "A+ "}</span>Larger text
        </button>
      )}
      <button
        type="button"
        onClick={() => update(size, !lowGlare)}
        aria-pressed={lowGlare}
        className={`min-h-11 rounded-md border px-3 py-2 font-medium transition-colors ${
          lowGlare
            ? "border-brand bg-note text-note-ink"
            : "border-line bg-background text-muted hover:border-brand/50 hover:text-ink"
        }`}
      >
        {lowGlare && <span aria-hidden="true">✓ </span>}Low glare
      </button>
    </div>
  );
}
