"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { regions, type Region } from "@/lib/conditionRegions";
import ArticleEmblem from "./ArticleEmblem";
import ReadingControls from "./ReadingControls";

type Guide = { slug: string; title: string; href: string; blurb: string };

export default function ConditionExplorer({ guides, byline, children }: {
  guides: Guide[];
  byline: ReactNode;
  children: ReactNode;
}) {
  // The initial server render always includes every link and A–Z anchor.
  const [area, setArea] = useState<Region | null>(null);
  const [query, setQuery] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const term = query.trim().toLowerCase();
  const matches = guides.filter(({ title, slug }) =>
    (!area || area.slugs.includes(slug)) &&
    [title, slug.replaceAll("-", " ")].some((label) => label.toLowerCase().includes(term)),
  );
  const letters = new Set(matches.map(({ title }) => title[0].toUpperCase()));

  function browse(region: Region | null, focusSearch = false) {
    setArea(region);
    setQuery("");
    (focusSearch ? search : heading).current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView();
  }

  return (
    <>
      <header id="atlas" tabIndex={-1} className="grid scroll-mt-24 items-center gap-6 pt-5 pb-9 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">Pain conditions · Illustrated atlas</p>
          <h1 className="mt-4 text-[clamp(2.4rem,5vw,4.25rem)] leading-tight font-semibold tracking-tight text-ink">Where does it hurt?</h1>
          <p className="mt-2"><span className="atlas-tools">Choose a spot on the illustration or a body area below to find guides. </span> You don’t need a diagnosis to start.</p>
          <div className="atlas-tools my-5 grid gap-2 min-[23rem]:grid-cols-2">
            {[...regions, null].map((region) => (
              <button
                key={region?.label ?? "all"}
                type="button"
                aria-pressed={region === area && !term}
                onClick={() => browse(region)}
                className="flex min-h-11 items-center justify-between gap-1 rounded-lg border border-edge bg-surface px-3 py-2 text-left font-semibold text-brand-strong hover:border-brand aria-pressed:bg-teal-700 aria-pressed:text-white"
              >
                {region?.label ?? "All conditions"}<span aria-hidden="true">→</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-5 font-semibold text-brand-strong underline underline-offset-4">
            <a href="#conditions-coverage" className="py-2" onClick={(e) => { e.preventDefault(); browse(null, true); }}>
              Browse {guides.length} guides
            </a>
            <a href="#today" className="py-2">Relief options</a>
          </div>
          <div className="mt-3"><ReadingControls /></div>
          <div className="mt-3">{byline}</div>
        </div>
        <div className="mx-auto w-full max-w-[27rem]">
          <div className="relative">
            <Image unoptimized loading="eager" src="/atlas/body.svg" width={420} height={470} className="w-full" alt="" />
            {regions.flatMap((region) => region.points.map(([x, y]) => (
              <button
                type="button"
                key={x + "-" + y}
                title={region.label}
                aria-label={region.label}
                aria-pressed={region === area}
                style={{ left: `${x / 4.2}%`, top: `${y / 4.7}%` }}
                className="atlas-tools group absolute grid size-[44px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
                onClick={() => browse(region)}
              >
                <span className="size-4 rounded-full border-2 border-white bg-amber-500 ring-4 ring-amber-600/40 outline outline-1 outline-amber-800 group-hover:bg-teal-800 group-aria-pressed:bg-teal-800" />
              </button>
            )))}
          </div>
          <div aria-hidden="true" className="flex justify-around text-sm tracking-widest text-subtle uppercase"><span>Front</span><span>Back</span></div>
        </div>
      </header>

      {children}

      <section className="py-10" aria-labelledby="conditions-coverage">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">Condition library</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <h2 id="conditions-coverage" ref={heading} tabIndex={-1} className="scroll-mt-24 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {area?.label ?? (term ? "Search results" : "Conditions A–Z")}
          </h2>
          <input
            ref={search}
            value={query}
            onChange={(event) => { setArea(null); setQuery(event.target.value); }}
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
          {area || query ? (
            <button type="button" onClick={() => browse(null)} className="min-h-11 font-semibold text-brand-strong underline">Show all guides</button>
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
