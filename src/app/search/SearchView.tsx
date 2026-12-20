import GuideDirectory from "./GuideDirectory";
import SearchResult from "@/components/SearchResult";
import SearchForm from "@/components/SearchForm";
import Link from "next/link";
import SearchBrowsePaths from "@/components/SearchBrowsePaths";
import { buildSearchIndex, prepare, search, suggestSpelling } from "@/lib/search";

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

export default function SearchView({ q = "", section, page }: {
  q?: string;
  section?: string | string[];
  page?: string | string[];
}) {
  if (!q) return <GuideDirectory />;
  const matches = search(INDEX, q, INDEX.length);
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
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-4xl sm:text-[2.75rem] sm:leading-[1.1] font-bold tracking-tight text-ink">
        Search
      </h1>

      <SearchForm q={q} />

      <Link href="/search#directory" prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4">
        Browse all guides by topic
      </Link>
      {results.length === 0 ? (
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
                      className={`inline-flex min-h-11 items-center rounded-full border px-3 text-sm font-semibold ${
                        activeSection === filter
                          ? "border-evergreen bg-evergreen text-white"
                          : "border-edge text-brand-strong hover:underline hover:border-brand"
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
                  className="group block rounded-xl border border-line bg-surface px-3 py-4 hover:border-brand sm:px-4"
                >
                  <SearchResult entry={r} />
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
