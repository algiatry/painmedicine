import type { Metadata } from "next";
import Link from "next/link";
import SearchBrowsePaths from "@/components/SearchBrowsePaths";
import { buildSearchIndex, prepare, search, suggestSpelling } from "@/lib/search";

export const metadata: Metadata = {
  title: "Search Pain Guides and Definitions",
  description:
    "Search by symptom, condition, treatment or medical term to find patient guides and glossary definitions on PainMedicine.com.",
  // An internal search-results page: keep the result listings out of the
  // index (they are thin and infinitely variable by query), but let crawlers
  // follow through to the pages they link. This is also the target of the
  // WebSite SearchAction in the site's structured data.
  robots: { index: false, follow: true },
};

// The index is built from static typed records, so prepare it once at module
// load rather than on every request.
const INDEX = prepare(buildSearchIndex());

const MAX_RESULTS = 20;

function searchHref(query: string, section: string, page = 1) {
  const params = new URLSearchParams({ q: query });
  if (section) params.set("section", section);
  if (page > 1) params.set("page", String(page));
  return `/search?${params}`;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; section?: string | string[]; page?: string | string[] }>;
}) {
  const { q: raw, section, page } = await searchParams;
  const q = (Array.isArray(raw) ? raw[0] ?? "" : raw ?? "").trim();
  const matches = q ? search(INDEX, q, INDEX.length) : [];
  const sections = [...new Set(matches.map((result) => result.section))].sort((a, b) => a.localeCompare(b, "en"));
  const activeSection = typeof section === "string" && sections.length > 1 && sections.includes(section) ? section : "";
  // Apply the filter before the display cap so lower-ranked sections remain browsable.
  const filtered = activeSection ? matches.filter((result) => result.section === activeSection) : matches;
  const pageCount = Math.max(1, Math.ceil(filtered.length / MAX_RESULTS));
  const requested = typeof page === "string" ? Number(page) : 1;
  const current = Number.isSafeInteger(requested) && requested > 0 ? Math.min(requested, pageCount) : 1;
  const start = (current - 1) * MAX_RESULTS;
  const results = filtered.slice(start, start + MAX_RESULTS);
  const suggestion = q && !matches.length ? suggestSpelling(INDEX, q) : undefined;

  return (
    <div className="mx-auto max-w-[42rem] px-4 sm:px-6 py-14">
      <h1 className="text-4xl sm:text-[2.75rem] sm:leading-[1.1] font-bold tracking-tight text-ink">
        Search
      </h1>

      <form
        role="search"
        action="/search"
        method="get"
        className="mt-8 flex gap-2"
      >
        <input
          type="search"
          name="q"
          key={q}
          defaultValue={q}
          aria-describedby="search-help"
          placeholder="Search conditions, treatments, terms…"
          aria-label="Search PainMedicine.com"
          enterKeyHint="search"
          className="min-w-0 flex-1 rounded-xl border border-edge bg-paper px-4 py-3 text-base text-ink placeholder:text-subtle focus:border-brand"
        />
        <button
          type="submit"
          className="shrink-0 rounded-xl bg-brand px-5 py-3 font-semibold text-background transition-colors hover:bg-brand/90"
        >
          Search
        </button>
      </form>

      <p id="search-help" className="mt-3 text-sm text-muted">
        Search for a symptom or topic. Leave out personal details because your words appear in the page address.
      </p>

      {q === "" ? (
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-ink">Browse by topic</h2>
          <SearchBrowsePaths />
        </div>
      ) : results.length === 0 ? (
        <div className="mt-8 space-y-2 wrap-anywhere">
          <p>No results for <strong>“{q}”</strong>.</p>
          {suggestion && (
            <p>
              Did you mean{" "}
              <Link href={searchHref(suggestion, "")} prefetch={false} className="font-semibold text-brand-strong underline underline-offset-4">
                {suggestion}
              </Link>?
            </p>
          )}
          <p>Try fewer words, like “back pain” or “first visit”, or browse a guide.</p>
          <SearchBrowsePaths />
        </div>
      ) : (
        <>
          {sections.length > 1 && (
            <nav aria-label="Filter search results by section" className="mt-6">
              <ul role="list" className="flex flex-wrap gap-2">
                {["", ...sections].map((filter) => (
                  <li key={filter}>
                    <Link
                      href={searchHref(q, filter)}
                      prefetch={false}
                      aria-current={activeSection === filter ? "page" : undefined}
                      className={`inline-flex min-h-11 items-center rounded-md border px-3 text-sm font-semibold ${
                        activeSection === filter
                          ? "border-brand bg-note text-note-ink"
                          : "border-line text-brand-strong underline underline-offset-2 hover:border-brand"
                      }`}
                    >
                      {filter || "All sections"}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <p className="mt-8 wrap-anywhere text-sm text-subtle" aria-live="polite">
            {filtered.length > MAX_RESULTS && `Showing ${start + 1}–${start + results.length} of `}
            {filtered.length} result{filtered.length === 1 ? "" : "s"} for{" "}
            <span className="font-semibold text-ink">“{q}”</span>
            {activeSection && <> in <strong>{activeSection}</strong></>}
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {results.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  prefetch={false}
                  className="group block rounded-xl border border-transparent px-3 py-4 transition-colors hover:border-line hover:bg-paper/70 sm:px-4"
                >
                  <span className="text-xs font-medium uppercase tracking-wide text-subtle">
                    {r.section}
                  </span>
                  {r.reviewLabel && <span className="ms-2 text-xs text-subtle">· {r.reviewLabel}</span>}
                  <span className="mt-1 block font-semibold text-ink group-hover:text-brand">
                    {r.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {r.summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {pageCount > 1 && (
            <nav aria-label="Search result pages" className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
              {current > 1 && (
                <Link href={searchHref(q, activeSection, current - 1)} prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4">
                  Previous results
                </Link>
              )}
              <span>Page {current} of {pageCount}</span>
              {current < pageCount && (
                <Link href={searchHref(q, activeSection, current + 1)} prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4">
                  Next results
                </Link>
              )}
            </nav>
          )}
        </>
      )}
    </div>
  );
}
