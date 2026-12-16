"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import HubIcon from "./HubIcon";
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

export default function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [index, setIndex] = useState<PreparedEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);

  const [expanded, setExpanded] = useState(false);
  const matches = useMemo(() => index ? search(index, query, index.length) : [], [index, query]);
  const results = expanded ? matches : matches.slice(0, 8);

  const suggestion = useMemo(
    () => index && !results.length && query.trim() ? suggestSpelling(index, query) : undefined,
    [index, query, results],
  );

  function chooseQuery(value: string) {
    scrollRef.current?.scrollTo(0, 0);
    setQuery(value);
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
      className="m-0 mx-auto h-dvh max-h-dvh w-full max-w-none sm:bottom-auto sm:mt-[8vh] sm:h-fit sm:max-h-[87dvh] sm:max-w-2xl sm:rounded-2xl border border-edge bg-surface p-0 text-ink shadow-2xl backdrop:bg-slate-900/50 backdrop:backdrop-blur-sm"
    >
      <form className="min-h-full wrap-anywhere sm:min-h-0" role="search" onSubmit={event => {
        event.preventDefault();
        setExpanded(true);
        scrollRef.current?.scrollTo(0, 0);
        inputRef.current?.focus();
      }}>
        <h2 className="px-4 pt-5 font-serif text-2xl font-semibold">Search guides and terms</h2>
        <div className="flex items-center gap-2 border-b border-edge px-2 sm:px-4 focus-within:shadow-[inset_0_-2px_0_var(--brand)]">
          <SearchIcon className="hidden size-5 shrink-0 text-subtle sm:block" />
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
            onChange={(e) => {
              scrollRef.current?.scrollTo(0, 0);
              setQuery(e.target.value);
              setExpanded(false);
              setActive(-1);
            }}
            onKeyDown={onInputKey}
            className="min-w-0 flex-1 bg-transparent py-4 text-base text-ink outline-none! placeholder:text-subtle [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="button"
            onClick={close}
            className="min-h-11 shrink-0 rounded-md px-2 py-1 text-sm font-medium text-subtle hover:border-faint hover:text-body"
          >
            Close
          </button>
        </div>

        <div ref={scrollRef} role="region" aria-label="Search suggestions" tabIndex={0}
          className="max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain p-2 focus-visible:-outline-offset-4 sm:max-h-[min(57dvh,31rem)]">
          <p className="px-3 py-2 text-sm text-muted">Search terms stay on this device.</p>
          <ul id="site-search-results" role="listbox" aria-label="Results">
            {results.map((r, i) => (
              <li
                key={r.href}
                id={`site-search-option-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => go(r.href)}
                className={`cursor-pointer rounded-xl px-3 py-2.5 ${
                  i === active ? "bg-note" : ""
                }`}
              >
                <HubIcon href={r.section === "Page" ? "/" : r.href.split("#")[0].split("/").slice(0, 2).join("/")} className="float-left mr-3 size-9 rounded-full bg-sunken p-2 text-brand-strong" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span
                    className={`font-semibold ${
                      i === active
                        ? "text-brand-strong"
                        : "text-ink"
                    }`}
                  >
                    {r.title}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wide text-subtle">
                    {r.section}
                  </span>
                </div>
                {r.reviewLabel && <p className="text-xs text-subtle">{r.reviewLabel}</p>}
                <p className="mt-0.5 line-clamp-2 text-sm text-muted">
                  {r.summary}
                </p>
              </li>
            ))}
          </ul>

          {matches.length > results.length && (
            <button type="submit" className="mt-1 min-h-11 w-full rounded-xl px-3 text-left font-semibold text-brand-strong hover:bg-note">
              Show all {matches.length} results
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
                <p>Try fewer words, like “back pain”, or browse a guide.</p>
              </div>
            ) : !trimmed ? (
              <div className="py-4">
                <p>Try one of these:</p>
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
            <div className="px-3 pb-2 text-sm"><SearchBrowsePaths onNavigate={close} /></div>
          )}
        </div>
      </form>
    </dialog>
  );
}
