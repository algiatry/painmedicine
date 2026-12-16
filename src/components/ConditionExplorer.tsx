"use client";

import PainAtlas, { type AtlasGuide } from "./PainAtlas";
import { GuideImage, FigureLink, LayoutSwitch } from "./LibraryTools";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { regions } from "@/lib/conditionRegions";
import ReadingControls from "./ReadingControls";

export default function ConditionExplorer({ illustrated, guides, byline, children }: {
  illustrated: string[];
  guides: AtlasGuide[];
  byline: ReactNode;
  children: ReactNode;
}) {
  // The initial server render always includes every link and A–Z anchor.
  const [list, setList] = useState(false);
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");
  const region = regions.find(item => item.label === area);
  const term = query.trim().toLowerCase();
  const matches = guides.filter(({ title, slug }) =>
    (!region || region.slugs.includes(slug)) && [title, slug.replaceAll("-", " ")].some((label) => label.toLowerCase().includes(term)),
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
          <select aria-label="Filter by body area" className="atlas-tools min-h-11 max-w-full rounded-lg border border-edge bg-surface px-3"
            value={area} onChange={e=>setArea(e.target.value)}>
            <option value="">All body areas</option>
            {regions.map(r=><option key={r.label}>{r.label}</option>)}
          </select>
          <input autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="search"
            aria-label="Search all conditions"
            placeholder="Search all conditions"
            className="atlas-tools min-h-11 w-full rounded-lg border border-edge bg-surface px-4 py-2 text-ink sm:max-w-xs"
          />
        </div>
        <div className="my-3 flex flex-wrap items-center justify-between gap-2">
          <LayoutSwitch list={list} change={setList} />
          <span role="status" className="text-muted">
            {matches.length ? `${matches.length} ${matches.length === 1 ? "guide" : "guides"}` : "No matches. Try a shorter name or show all guides."}
          </span>
          {query || area ? (
            <button type="button" onClick={() => {setQuery(""); setArea("")}} className="min-h-11 font-semibold text-brand-strong underline">Show all guides</button>
          ) : (
            <nav aria-label="Jump to conditions by letter" className="flex flex-wrap">
              {[...letters].map((letter) => (
                <a key={letter} href={`#conditions-${letter}`} aria-label={`Conditions starting with ${letter}`} className="grid size-11 place-items-center font-semibold text-brand-strong underline underline-offset-2">{letter}</a>
              ))}
            </nav>
          )}
        </div>
        <ul className={list?"grid gap-3":"grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
          {matches.map(({ slug, href, title, blurb }, index) => (
            <li key={href} className="flex flex-col rounded-lg border border-line bg-surface p-4 hover:border-brand">
              <Link
                prefetch={false}
                href={href}
                id={matches[index - 1]?.title[0] !== title[0] ? `conditions-${title[0].toUpperCase()}` : undefined}
                className="group block flex-1 scroll-mt-24"
              >
                {!list && <GuideImage hub="conditions" slug={slug} />}
                <span className="min-w-0 wrap-anywhere">
                  <span className="font-serif text-2xl font-semibold leading-tight text-ink group-hover:underline">{title}</span>
                  <span className="mt-1 block text-[0.92em] text-muted">{blurb}</span>
                </span>
              </Link>
              {illustrated.includes(slug) && <FigureLink slug={slug} title={title} />}
            </li>
          ))}
        </ul>
        <a href="#atlas" className="mt-4 inline-block py-2 font-semibold text-brand-strong underline">Return to the body atlas</a>
        <p className="mt-2 text-base text-muted">These links help you explore guides. They can’t tell you what’s causing your pain. <Link className="underline" href="/find-help">Find help</Link></p>
      </section>
    </>
  );
}
