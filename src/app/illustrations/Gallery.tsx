"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { categories, collections, guidePath, matchesFigure, type Illustration } from "@/lib/illustrations";
import Viewer from "./Viewer";

const pill = "min-h-11 rounded-full border border-edge bg-surface px-4 py-2 font-semibold text-brand-strong hover:underline aria-pressed:border-teal-700 aria-pressed:bg-teal-700 aria-pressed:text-white";
const featured = [collections[0].titles[0], collections[1].titles[0], collections[2].titles[0], collections[0].titles[1]];

export default function Gallery({ items }: { items: Illustration[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [collection, setCollection] = useState<(typeof collections)[number]>();
  const [page, setPage] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);
  const [viewer, setViewer] = useState<{ list: Illustration[]; index: number }>();
  const heading = useRef<HTMLHeadingElement>(null);
  const byTitle = new Map(items.map((item) => [item.title, item]));
  const pool = collection ? collection.titles.map((title) => byTitle.get(title)!) :
    [...featured.map((title) => byTitle.get(title)!), ...items.filter((item) => !featured.includes(item.title))];
  const results = pool.filter((item) =>
    (filter === "saved" ? saved.includes(item.title) : !filter || item.hub === filter) &&
    (!query.trim() || matchesFigure(item, query)),
  );
  const limit = collection ? 1 : 9;
  const pages = Math.ceil(results.length / limit);
  const current = Math.max(0, Math.min(page, pages - 1));
  const cards = results.slice(current * limit, (current + 1) * limit);
  const spotlight = collection || (!filter && !query && !current);

  function jump(next: number) {
    setPage(next);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView();
  }
  function browse(key: string, clear = false) {
    setFilter(key);
    setPage(0);
    setCollection(undefined);
    if (clear || key === "saved") setQuery("");
  }
  function toggle(title: string) {
    setSaved((list) => list.includes(title) ? list.filter((t) => t !== title) : [...list, title]);
    if (filter === "saved" && !viewer) heading.current?.focus();
  }

  return (
    <section className="my-7 wrap-anywhere">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 text-3xl font-semibold tracking-tight wrap-anywhere text-ink">
          {collection?.question ?? (filter === "saved" ? "Saved illustrations" : "Browse illustrations")}
        </h2>
        <input type="search" autoComplete="off" aria-label="Search illustrations" placeholder="Search back pain, migraine, nerves…"
          className="atlas-tools min-h-12 w-full rounded-full border border-brand bg-surface px-5 sm:max-w-sm"
          value={query} onChange={(e) => { setQuery(e.target.value); setCollection(undefined); setPage(0); }} />
      </div>
      <div className="atlas-tools my-4 flex flex-wrap gap-2 text-base">
        {Object.entries({ "": "All", ...categories }).map(([key, label]) => (
          <button key={key} className={pill} aria-pressed={!collection && filter === key} onClick={() => browse(key)}>{label}</button>
        ))}
        <button className={pill + " sm:ms-auto"} aria-pressed={filter === "saved"} onClick={() => browse("saved")}>Saved · {saved.length}</button>
      </div>
      <details className="atlas-tools rounded-xl bg-note px-4 text-note-ink">
        <summary className="min-h-12 cursor-pointer py-3 font-semibold">Explore four guided collections</summary>
        <div className="grid gap-3 pb-4 md:grid-cols-2">
          {collections.map((series) => (
            <button key={series.question} className="flex items-center gap-4 rounded-xl border border-line bg-surface p-3 text-left font-semibold text-ink hover:border-brand"
              onClick={(event) => {
                event.currentTarget.closest("details")!.open = false;
                browse("", true);
                setCollection(series);
                jump(0);
              }}>
              <Image unoptimized src={byTitle.get(series.titles[0])!.image} width={96} height={80} alt="" className="h-20 w-1/4 rounded-lg bg-plate object-contain" />
              {series.question} →
            </button>
          ))}
        </div>
      </details>
      <div className="atlas-tools my-3 flex flex-wrap items-center justify-between gap-2 text-base text-muted">
        <span role="status">{results.length} {results.length === 1 ? "illustration" : "illustrations"}{pages > 1 && ` · ${collection ? "Step" : "Page"} ${current + 1} of ${pages}`}</span>
        {(query || filter || collection) && <button className="min-h-11 font-semibold underline" onClick={() => browse("", true)}>Reset filters</button>}
      </div>
      {!cards.length && <p className="rounded-xl bg-paper p-5">{filter === "saved" && !saved.length ? "Save an illustration to revisit it here." : "No matches. Try a shorter search or reset the filters."}</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((item, index) => {
          const wide = spotlight && index === 0;
          const open = () => setViewer({ list: results, index: current * limit + index });
          const kept = saved.includes(item.title);
          return (
            <article key={item.title} className={`overflow-hidden rounded-2xl border border-line bg-surface ${wide ? "col-span-full grid items-center md:grid-cols-[1.25fr_1fr]" : "flex flex-col"}`}>
              <button className="atlas-tools block w-full cursor-zoom-in bg-plate p-4 focus-visible:-outline-offset-4"
                aria-label={`View ${item.title}`} onClick={open}>
                <Image unoptimized src={item.image} width={640} height={330} alt="" className={`w-full object-contain ${wide ? "h-48 md:h-64" : "h-44"}`} />
              </button>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">{wide && !collection ? "Featured illustration" : categories[item.hub]}</p>
                <h3 className={`font-semibold tracking-tight text-ink ${wide ? "text-3xl" : "text-2xl"}`}>{item.title}</h3>
                {wide && <p>{item.guide}</p>}
                <div className="atlas-tools mt-auto flex flex-wrap gap-2 text-base">
                  <button className="min-h-11 rounded-full bg-teal-700 px-4 py-2 font-semibold text-white hover:underline" onClick={open}>View illustration</button>
                  <button className={pill} aria-pressed={kept} onClick={() => toggle(item.title)}>{kept ? "Saved ✓" : "Save +"}</button>
                </div>
                <Link href={guidePath(item)} prefetch={false} className="py-2 font-semibold text-brand-strong underline">Read guide<span className="sr-only"> about {item.guide}</span> →</Link>
              </div>
            </article>
          );
        })}
      </div>
      {pages > 1 && (
        <div className="atlas-tools my-5 flex flex-wrap items-center justify-center gap-3 text-base">
          <button disabled={!current} className={pill + " disabled:opacity-50"} onClick={() => jump(current - 1)}>← Previous</button>
          <span>{current + 1} / {pages}</span>
          <button disabled={current + 1 >= pages} className={pill + " disabled:opacity-50"} onClick={() => jump(current + 1)}>Next →</button>
        </div>
      )}
      <p className="atlas-tools mt-4 text-base text-muted">Searches and saved figures stay on this page and clear on reload. Illustrations can’t diagnose pain.</p>
      {viewer && <Viewer {...viewer} saved={saved} toggle={toggle} close={() => {
        setViewer(undefined);
        if (filter === "saved") heading.current?.focus();
      }} />}
    </section>
  );
}
