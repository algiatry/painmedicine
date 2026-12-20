"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SearchResult from "./SearchResult";
import SearchIcon from "./SearchIcon";
import SearchBrowsePaths from "@/components/SearchBrowsePaths";
import { prepare, search, suggestSpelling, type PreparedEntry, type SearchEntry } from "@/lib/search";

/** Starting points shown before anything is typed. */
const SUGGESTIONS = ["Low back pain", "Sciatica", "Nerve pain", "Opioids", "Nociplastic"];

// Keep the prepared index across dialog mounts and retry a failed request.
let pendingIndex: Promise<PreparedEntry[]> | undefined;

async function fetchIndex() {
  const response = await fetch("/search-index.json");
  if (!response.ok) throw new Error(String(response.status));
  const entries: SearchEntry[] = await response.json();
  return prepare(entries);
}

export default function SearchDialog({ onClose, initialQuery = "" }: { onClose: () => void; initialQuery?: string }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [index, setIndex] = useState<PreparedEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState(initialQuery);
  const [active, setActive] = useState(-1);

  const [expanded, setExpanded] = useState(false);
  const matches = useMemo(() => index ? search(index, query, index.length) : [], [index, query]);
  const [section, setSection] = useState("");
  const sections = [...new Set(matches.map((entry) => entry.section))].sort();
  const filtered = section ? matches.filter((entry) => entry.section === section) : matches;
  const results = expanded ? filtered : filtered.slice(0, 8);

  const suggestion = useMemo(
    () => index && !results.length && query.trim() ? suggestSpelling(index, query) : undefined,
    [index, query, results],
  );

  function chooseQuery(value: string) {
    scrollRef.current?.scrollTo(0, 0);
    setQuery(value);
    setSection("");
    setExpanded(false);
    setActive(-1);
    inputRef.current?.focus();
  }

  function loadIndex() {
    pendingIndex ??= fetchIndex();
    pendingIndex.then(setIndex, () => {
      pendingIndex = undefined;
      setFailed(true);
    });
  }

  useEffect(() => {
    dialogRef.current?.showModal();
    inputRef.current?.focus();
    loadIndex();
  }, []);

  const close = () => dialogRef.current?.close();

  function go(href: string) {
    close();
    router.push(href);
  }

  function onInputKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (results.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      const next = Math.max(0, Math.min(active + (e.key === "ArrowDown" ? 1 : -1), results.length - 1));
      setActive(next);
      document.getElementById(`site-search-option-${next}`)?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active].href);
    }
  }

  const trimmed = query.trim();

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search the site"
      onClose={onClose}
      // A click on the backdrop lands on the dialog element itself.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-0 mx-auto h-dvh max-h-dvh w-full max-w-none sm:bottom-auto sm:mt-[8vh] sm:h-fit sm:max-h-[87dvh] sm:max-w-2xl sm:rounded-2xl border border-edge bg-surface p-0 whitespace-normal font-normal text-ink shadow-2xl backdrop:bg-slate-900/50 backdrop:backdrop-blur-sm"
    >
      <form className="min-h-full wrap-anywhere sm:min-h-0" role="search" onSubmit={event => {
        event.preventDefault();
        setExpanded(true);
        scrollRef.current?.scrollTo(0, 0);
        inputRef.current?.focus();
      }}>
        <div className="[background:var(--signature-banner)] p-4 text-white sm:px-6">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 className="font-serif text-2xl font-semibold sm:text-3xl">Search guides and terms</h2>
            <button type="button" onClick={close} className="min-h-11 shrink-0 px-1 text-sm font-semibold hover:underline focus-visible:outline-white">
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-surface px-4 focus-within:ring-2 focus-within:ring-sunlight">
            <SearchIcon className="size-5 shrink-0 text-subtle" />
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls="site-search-results"
              aria-activedescendant={results[active] ? `site-search-option-${active}` : undefined}
              aria-autocomplete="list"
              aria-label="Search conditions, treatments, and terms"
              placeholder="Search the site…"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              value={query}
              onChange={(e) => chooseQuery(e.target.value)}
              onKeyDown={onInputKey}
              className="min-w-0 flex-1 bg-transparent py-4 text-base text-ink outline-none! placeholder:text-subtle [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" onClick={() => chooseQuery("")} className="min-h-11 text-sm font-semibold text-brand-strong hover:underline">Clear</button>
            )}
          </div>
          <p className="mt-2 text-sm text-seafoam">Search terms stay on this device.</p>
        </div>

        <div ref={scrollRef} role="region" aria-label="Search suggestions" tabIndex={0}
          className="max-h-[calc(100dvh-12rem)] min-h-44 overflow-y-auto overscroll-contain p-2 focus-visible:-outline-offset-4 sm:max-h-[min(57dvh,31rem)]">
          {matches.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-sm">
              <span className="font-semibold">{filtered.length} {filtered.length === 1 ? "result" : "results"}</span>
              {sections.length > 1 && (
                <select aria-label="Filter by section" value={section}
                  className="min-h-11 max-w-full rounded-full border border-edge bg-surface px-3 font-semibold text-brand-strong"
                  onChange={(event) => {
                    setSection(event.target.value);
                    setExpanded(false);
                    setActive(-1);
                  }}>
                  <option value="">All sections</option>
                  {sections.map((name) => <option key={name}>{name}</option>)}
                </select>
              )}
            </div>
          )}
          <ul id="site-search-results" role="listbox" aria-label="Results">
            {results.map((r, i) => (
              <li
                key={r.href}
                id={`site-search-option-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => go(r.href)}
                className={`group cursor-pointer rounded-xl border px-3 py-3 mb-1 ${
                  i === active ? "border-brand bg-note" : "border-transparent"
                }`}
              >
                <SearchResult entry={r} compact />
              </li>
            ))}
          </ul>

          {filtered.length > results.length && (
            <button type="submit" className="mt-1 min-h-11 w-full rounded-xl px-3 text-left font-semibold text-brand-strong hover:bg-note">
              Show all {filtered.length} results
            </button>
          )}

          <div aria-live="polite" className="px-3 text-sm text-muted">
            {failed ? (
              <p className="py-6">
                Search could not load. Check your connection and{" "}
                <button
                  type="button"
                  className="font-medium text-brand underline"
                  onClick={() => {
                    inputRef.current?.focus();
                    setFailed(false);
                    loadIndex();
                  }}
                >
                  try again
                </button>
                .
              </p>
            ) : !index ? (
              <p className="py-6">Loading…</p>
            ) : trimmed && results.length === 0 ? (
              <div className="pt-4 wrap-anywhere">
                <p>No results for &ldquo;{trimmed}&rdquo;.</p>
                {suggestion && (
                  <button type="button" onClick={() => chooseQuery(suggestion)}
                    className="min-h-11 text-start font-semibold text-brand-strong underline underline-offset-4">
                    Did you mean {suggestion}?
                  </button>
                )}
                <p>Try fewer words or browse a topic below.</p>
                <button type="button" onClick={() => chooseQuery("Back pain")}
                  className="mt-2 min-h-11 rounded-full border border-edge px-4 font-semibold text-brand-strong hover:border-brand">
                  Search for “back pain”
                </button>
              </div>
            ) : !trimmed ? (
              <div className="py-4">
                <p className="font-semibold text-ink">Try a topic</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => chooseQuery(s)}
                        className="min-h-11 rounded-full border border-edge px-3 py-1.5 text-sm font-medium text-body hover:border-brand hover:text-brand"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="sr-only">{results.length} suggestions available. Use the arrow keys to explore.</p>
            )}
          </div>
          {(failed || (index && results.length === 0)) && (
            <div className="px-3 pb-2 text-sm">
              <Link href="/search#directory" prefetch={false} onNavigate={close}
                className="inline-flex min-h-11 items-center text-base font-semibold text-brand-strong underline underline-offset-4">
                Browse all guides by topic →
              </Link>
              <SearchBrowsePaths onNavigate={close} />
            </div>
          )}
        </div>
      </form>
    </dialog>
  );
}
