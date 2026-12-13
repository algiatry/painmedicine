"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import SearchBrowsePaths from "@/components/SearchBrowsePaths";
import { prepare, search, suggestSpelling, type PreparedEntry, type SearchEntry } from "@/lib/search";

/** Starting points shown before anything is typed. */
const SUGGESTIONS = ["Low back pain", "Sciatica", "Nerve pain", "Opioids", "Nociplastic"];

/**
 * Header search: a button that opens a native <dialog> (focus trap, Escape,
 * and backdrop come from the platform). The index is fetched the first time
 * the dialog opens and ranked in the browser – only “See all results” submits the query.
 */
export default function SiteSearch() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [index, setIndex] = useState<PreparedEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => (index ? search(index, query) : []), [index, query]);

  const suggestion = useMemo(
    () => index && !results.length && query.trim() ? suggestSpelling(index, query) : undefined,
    [index, query, results],
  );

  function chooseQuery(value: string) {
    scrollRef.current?.scrollTo(0, 0);
    setQuery(value);
    setActive(0);
    inputRef.current?.focus();
  }

  function open() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActive(0);
    scrollRef.current?.scrollTo(0, 0);
    dialog.showModal();
    inputRef.current?.select();
    if (!index) loadIndex();
  }

  async function loadIndex() {
    setFailed(false);
    try {
      const response = await fetch("/search-index.json");
      if (!response.ok) throw new Error(String(response.status));
      const entries: SearchEntry[] = await response.json();
      setIndex(prepare(entries));
    } catch {
      setFailed(true);
    }
  }

  const close = () => dialogRef.current?.close();

  function go(href: string) {
    close();
    router.push(href);
  }

  // ⌘K / Ctrl+K anywhere; "/" when not already typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target?.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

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
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Search the site"
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full font-semibold text-white hover:bg-white/10 focus-visible:outline-white @min-[70rem]:border @min-[70rem]:border-white/60 @min-[70rem]:px-4"
      >
        <SearchIcon className="size-5" />
        <span className="hidden @min-[70rem]:inline">Search</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Search the site"
        onClose={(event) => {
          // Native close events are queued and can arrive after a quick reopen.
          if (!event.currentTarget.open) setQuery("");
        }}
        // A click on the backdrop lands on the dialog element itself.
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 mx-auto mt-[8vh] w-[calc(100%-1.5rem)] max-w-xl rounded-2xl border border-edge bg-surface p-0 text-ink shadow-2xl backdrop:bg-slate-900/50 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center gap-3 border-b border-edge px-4 focus-within:shadow-[inset_0_-2px_0_var(--brand)]">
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
            onChange={(e) => {
              scrollRef.current?.scrollTo(0, 0);
              setQuery(e.target.value);
              setActive(0);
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

        <div ref={scrollRef} className="max-h-[min(60vh,28rem)] overflow-y-auto overscroll-contain p-2">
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
                  <span className="shrink-0 text-xs font-medium uppercase tracking-wide text-subtle">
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

          {index && trimmed && results.length > 0 && (
            <button
              type="button"
              onClick={() => go(`/search?q=${encodeURIComponent(trimmed)}`)}
              className="mt-1 flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-brand hover:bg-note"
            >
              <span className="text-start wrap-anywhere">
                See all results for &ldquo;{trimmed}&rdquo;
                <span className="block text-xs font-normal text-muted">Opens a page with your search in the address.</span>
              </span>
              <span aria-hidden="true">&rarr;</span>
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
                    void loadIndex();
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
      </dialog>
    </>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}
