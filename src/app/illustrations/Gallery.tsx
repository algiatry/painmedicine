"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { regions } from "@/lib/conditionRegions";
import { guideFromHash, fromRegion, categories, collections, guidePath, matchesFigure, type Illustration } from "@/lib/illustrations";
import Viewer from "./Viewer";

const pill = "min-h-11 rounded-full border border-edge bg-surface px-4 py-2 font-semibold text-brand-strong hover:underline aria-pressed:border-teal-700 aria-pressed:bg-evergreen aria-pressed:text-white";
const featured = [collections[0].titles[0], collections[1].titles[0], collections[2].titles[0], collections[0].titles[1]];

export default function Gallery({ items, covers }: { items: Illustration[]; covers: ReactNode[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const region = regions.find((area) => area.label === filter);
  const [guide, setGuide] = useState<Illustration>();
  const [collection, setCollection] = useState<(typeof collections)[number]>();
  const [page, setPage] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);
  const [viewer, setViewer] = useState<{ list: Illustration[]; index: number }>();
  const heading = useRef<HTMLHeadingElement>(null);
  const byTitle = new Map(items.map((item) => [item.title, item]));
  const pool = guide ? items.filter((item) => item.slug === guide.slug) : collection ? collection.titles.map((title) => byTitle.get(title)!) :
    [...featured.map((title) => byTitle.get(title)!), ...items.filter((item) => !featured.includes(item.title))];
  const results = pool.filter((item) =>
    (region ? fromRegion(item, region) : filter === "saved" ? saved.includes(item.title) : !filter || item.hub === filter) &&
    (!query.trim() || matchesFigure(item, query)),
  );
  const limit = collection ? 1 : 9;
  const pages = Math.ceil(results.length / limit);
  const current = Math.max(0, Math.min(page, pages - 1));
  const cards = results.slice(current * limit, (current + 1) * limit);
  const spotlight = collection || (!guide && !filter && !query && !current) || results.length === 1;

  // Resolve only known guide fragments. Keep free-text searches and saves in memory.
  useEffect(() => {
    function followGuide() {
      const match = guideFromHash(items, window.location.hash);
      setGuide(match);
      if (!match) return;
      setQuery("");
      setCollection(undefined);
      setPage(0);
      setFilter("");
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView();
    }
    const frame = requestAnimationFrame(followGuide);
    window.addEventListener("hashchange", followGuide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", followGuide);
    };
  }, [items]);

  function jump(next: number) {
    setPage(next);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView();
  }
  function browse(key: string, clear = false) {
    if (guide) {
      setGuide(undefined);
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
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
      <div className="atlas-tools mb-8">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-ink">Guided collections</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((series, index) => (
            <button key={series.question} aria-pressed={series === collection}
              className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 text-left hover:border-brand aria-pressed:border-brand aria-pressed:bg-note lg:flex-col lg:items-start lg:p-4"
              onClick={() => {
                browse("", true);
                setCollection(series);
                jump(0);
              }}>
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-plate">{covers[index]}</span>
              <span className="flex flex-1 flex-col justify-between gap-1 lg:gap-3">
                <span className="font-serif text-xl leading-tight font-semibold text-ink group-hover:underline">{series.question}</span>
                <span className="text-sm font-semibold text-brand-strong">{series.titles.length} illustrations <span aria-hidden="true">→</span></span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 text-3xl font-semibold tracking-tight wrap-anywhere text-ink">
        {guide ? `Illustrations from ${guide.guide}` : collection?.question ?? region?.label ?? (filter === "saved" ? "Saved illustrations" : "Browse illustrations")}
      </h2>
      {!guide && (
        <>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <input type="search" autoComplete="off" aria-label="Search illustrations" placeholder="Search by topic or guide…"
              className="atlas-tools min-h-12 w-full rounded-full border border-brand bg-surface px-5 sm:w-auto sm:min-w-0 sm:flex-1"
              value={query} onChange={(e) => { setQuery(e.target.value); setCollection(undefined); setPage(0); }} />
            <label className="atlas-tools flex w-full flex-wrap items-center gap-2 font-semibold text-brand-strong sm:w-auto">
              Body area
              <select className="min-h-12 min-w-0 flex-1 rounded-full border border-edge bg-surface px-3"
                value={region?.label ?? ""} onChange={(event) => browse(event.target.value)}>
                <option value="">All areas</option>
                {regions.map((area) => <option key={area.label}>{area.label}</option>)}
              </select>
            </label>
          </div>
          {region && <p className="mt-3 text-muted">Illustrations from condition guides that cover this area.</p>}
          <div className="atlas-tools my-4 flex flex-wrap gap-2 text-base">
            {Object.entries({ "": "All", ...categories }).map(([key, label]) => (
              <button key={key} className={pill} aria-pressed={!collection && filter === key} onClick={() => browse(key)}>{label}</button>
            ))}
            <button className={pill + " sm:ms-auto"} aria-pressed={filter === "saved"} onClick={() => browse("saved")}>Saved · {saved.length}</button>
          </div>
        </>
      )}
      <div className="atlas-tools my-3 flex flex-wrap items-center justify-between gap-2 text-base text-muted">
        <span role="status">{results.length} {results.length === 1 ? "illustration" : "illustrations"}{pages > 1 && ` · ${collection ? "Step" : "Page"} ${current + 1} of ${pages}`}</span>
        {(query || filter || collection || guide) && (
          <button className="min-h-11 font-semibold underline" onClick={() => {
            browse("", true);
            jump(0);
          }}>
            {guide ? "Browse all illustrations" : "Reset filters"}
          </button>
        )}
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
                <Image unoptimized src={item.image} width={640} height={330} alt="" className={`w-full object-contain ${wide ? "h-60 md:h-80" : "h-56"}`} />
              </button>
              <noscript>
                <Image unoptimized src={item.image} width={640} height={330} alt={item.description} className="h-auto w-full bg-plate p-3" />
              </noscript>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">{wide && !guide && !collection && !query && !filter ? "Featured illustration" : categories[item.hub]}</p>
                <h3 className={`font-semibold tracking-tight text-ink ${wide ? "text-3xl" : "text-2xl"}`}>{item.title}</h3>
                <p className="text-sm text-muted">{item.review}</p>
                <div className="atlas-tools mt-auto flex flex-wrap gap-2 text-base">
                  <button className="min-h-11 rounded-full bg-evergreen px-4 py-2 font-semibold text-white hover:underline" onClick={open}>View illustration</button>
                  <button className={pill} aria-pressed={kept} onClick={() => toggle(item.title)}>{kept ? "Saved ✓" : "Save +"}</button>
                </div>
                <Link href={guidePath(item)} prefetch={false} className="py-2 font-semibold text-brand-strong underline">Read guide · {item.guide} →</Link>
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
