"use client";

import PainAtlas, { type AtlasGuide } from "./PainAtlas";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import ArticleEmblem from "./ArticleEmblem";
import ReadingControls from "./ReadingControls";

export default function ConditionExplorer({ guides, byline, children }: {
  guides: AtlasGuide[];
  byline: ReactNode;
  children: ReactNode;
}) {
  // The initial server render always includes every link and A–Z anchor.
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = guides.filter(({ title, slug }) =>
    [title, slug.replaceAll("-", " ")].some((label) => label.toLowerCase().includes(term)),
  );
  const letters = new Set(matches.map(({ title }) => title[0].toUpperCase()));

  return (
    <>
      <PainAtlas guides={guides} />
      <div className="my-5 grid gap-4">
        <ReadingControls />
        {byline}
      </div>
      {children}

      <section className="py-10" aria-labelledby="conditions-coverage">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">Condition library</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <h2 id="conditions-coverage" tabIndex={-1} className="scroll-mt-24 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {term ? "Search results" : "Conditions A–Z"}
          </h2>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="search"
            aria-label="Search all conditions"
            placeholder="Search all conditions"
            className="atlas-tools min-h-11 w-full rounded-lg border border-edge bg-surface px-4 py-2 text-ink sm:max-w-xs"
          />
        </div>
        <div className="my-3 flex flex-wrap items-center justify-between gap-2">
          <span role="status" className="text-muted">
            {matches.length ? `${matches.length} ${matches.length === 1 ? "guide" : "guides"}` : "No matches. Try a shorter name or show all guides."}
          </span>
          {query ? (
            <button type="button" onClick={() => setQuery("")} className="min-h-11 font-semibold text-brand-strong underline">Show all guides</button>
          ) : (
            <nav aria-label="Jump to conditions by letter" className="flex flex-wrap">
              {[...letters].map((letter) => (
                <a key={letter} href={`#conditions-${letter}`} aria-label={`Conditions starting with ${letter}`} className="grid size-11 place-items-center font-semibold text-brand-strong underline underline-offset-2">{letter}</a>
              ))}
            </nav>
          )}
        </div>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {matches.map(({ slug, href, title, blurb }, index) => (
            <li key={href}>
              <Link
                prefetch={false}
                href={href}
                id={matches[index - 1]?.title[0] !== title[0] ? `conditions-${title[0].toUpperCase()}` : undefined}
                className="group flex h-full scroll-mt-24 items-start gap-3 rounded-xl border border-line bg-surface p-4 hover:border-brand"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-plate">
                  <ArticleEmblem slug={slug} className="size-8" />
                </span>
                <span className="min-w-0 wrap-anywhere">
                  <span className="font-semibold text-ink group-hover:underline">{title}</span>
                  <span className="mt-1 block text-[0.92em] text-muted">{blurb}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <a href="#atlas" className="mt-4 inline-block py-2 font-semibold text-brand-strong underline">Return to the body atlas</a>
        <p className="mt-2 text-base text-muted">These links help you explore guides. They can’t tell you what’s causing your pain. <Link className="underline" href="/find-help">Find help</Link></p>
      </section>
    </>
  );
}
