"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { regions } from "@/lib/conditionRegions";
import {
  guideFromHash,
  filterFigures,
  categories,
  collections,
  guidePath,
  type Illustration,
} from "@/lib/illustrations";
import { LayoutSwitch } from "@/components/LibraryTools";
import ClinicalIcon from "@/components/ClinicalIcon";
import SearchIcon from "@/components/SearchIcon";
import Viewer from "./Viewer";

const control =
  "inline-flex items-center justify-center gap-1 min-h-11 min-w-11 rounded-md border border-edge bg-surface px-1 sm:px-2 font-semibold text-brand-strong hover:bg-note aria-pressed:border-brand aria-pressed:bg-note";
const featured = [
  collections[1].titles[0],
  collections[0].titles[0],
  collections[0].titles[1],
  collections[2].titles[0],
];

export default function Gallery({ items }: { items: Illustration[] }) {
  const [list, setList] = useState(false);
  const [alphabetical, setAlphabetical] = useState(false);
  const picker = useRef<HTMLDialogElement>(null);
  const [selectedArea, setArea] = useState("");
  const [onlySaved, setOnlySaved] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const region = regions.find((area) => area.label === selectedArea);
  const [guide, setGuide] = useState<Illustration>();
  const [collection, setCollection] = useState<(typeof collections)[number]>();
  const [limit, setLimit] = useState(12);
  const [saved, setSaved] = useState<string[]>([]);
  const [viewer, setViewer] = useState<{ list: Illustration[]; index: number }>();
  const grid = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const byTitle = new Map(items.map((item) => [item.title, item]));
  const pool = guide
    ? items.filter((item) => item.slug === guide.slug)
    : collection
      ? collection.titles.map((title) => byTitle.get(title)!)
      : [
          ...featured.map((title) => byTitle.get(title)!),
          ...items.filter((item) => !featured.includes(item.title)),
        ];
  const results = filterFigures(pool, {
    region,
    topic: filter,
    query,
    saved: onlySaved ? saved : undefined,
    alphabetical,
  });
  const cards = results.slice(0, limit);

  // Resolve only known guide fragments. Keep free-text searches and saves in memory.
  useEffect(() => {
    function followGuide() {
      const match = guideFromHash(items, window.location.hash);
      setGuide(match);
      if (!match) return;
      setQuery("");
      setCollection(undefined);
      setLimit(12);
      setArea("");
      setOnlySaved(false);
      setAlphabetical(false);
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

  function reset() {
    if (guide) {
      setGuide(undefined);
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    setQuery("");
    setCollection(undefined);
    setFilter("");
    setArea("");
    setOnlySaved(false);
    setAlphabetical(false);
    setLimit(12);
    heading.current?.focus();
  }
  function toggle(title: string) {
    setSaved((list) => (list.includes(title) ? list.filter((t) => t !== title) : [...list, title]));
    if (onlySaved && !viewer) heading.current?.focus();
  }

  return (
    <section className="mb-7 wrap-anywhere">
      <div className="atlas-tools relative mx-2 -mt-4 grid grid-cols-2 gap-2 rounded-lg border border-line bg-surface p-3 text-base shadow-sm sm:mx-4 lg:grid-cols-[2fr_1fr_1fr_auto_auto]">
        <label className="col-span-2 flex min-h-12 items-center gap-2 rounded-md border border-edge px-3 lg:col-span-1">
          <SearchIcon className="size-5 shrink-0" />
          <input
            type="search"
            autoComplete="off"
            aria-label="Search illustrations"
            placeholder="Search by topic or guide"
            className="min-h-11 w-full min-w-0"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(12);
            }}
          />
        </label>
        <select
          aria-label="Filter by topic"
          className={control}
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setLimit(12);
          }}
        >
          <option value="">All topics</option>
          {Object.entries(categories).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        <select
          aria-label="Body area"
          className={control}
          value={selectedArea}
          onChange={(e) => {
            setArea(e.target.value);
            setLimit(12);
          }}
        >
          <option value="">All body areas</option>
          {regions.map((area) => (
            <option key={area.label}>{area.label}</option>
          ))}
        </select>
        <button className={control} aria-haspopup="dialog" onClick={() => picker.current?.showModal()}>
          <ClinicalIcon name="layers" /> Collections
        </button>
        <button
          className={control}
          aria-pressed={onlySaved}
          onClick={() => {
            setOnlySaved(!onlySaved);
            setLimit(12);
          }}
        >
          <ClinicalIcon name="save" filled={onlySaved} /> Saved ({saved.length})
        </button>
      </div>
      <dialog
        ref={picker}
        aria-labelledby="collection-title"
        className="m-auto w-[94%] max-w-3xl rounded-lg bg-surface p-5 text-ink backdrop:bg-slate-950/70"
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 id="collection-title" className="text-2xl font-semibold">
            Guided collections
          </h2>
          <button className={control} onClick={() => picker.current?.close()}>
            Close ×
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {collections.map((series) => (
            <button
              key={series.question}
              aria-pressed={series === collection}
              className={control + " flex-col items-start p-4 text-left"}
              onClick={() => {
                picker.current?.close();
                reset();
                setCollection(series);
              }}
            >
              <span className="font-serif text-xl text-ink">{series.question}</span>
              {series.titles.length} illustrations →
            </button>
          ))}
        </div>
      </dialog>
      {region && <p className="mt-3 text-muted">Body areas include only condition guides covering that area.</p>}
      <div className="my-5 flex flex-wrap items-center justify-between gap-2">
        <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 text-3xl font-semibold tracking-tight text-ink">
          {guide
            ? `Illustrations from ${guide.guide}`
            : (collection?.question ?? (onlySaved ? "Saved illustrations" : ""))}
          <span className="block" role="status">
            {results.length} {results.length === 1 ? "illustration" : "illustrations"}
          </span>
        </h2>
        <div className="atlas-tools flex flex-wrap items-center gap-2 text-base">
          {(query || filter || region || collection || guide || onlySaved) && (
            <button className="min-h-11 font-semibold text-brand-strong underline" onClick={reset}>
              {guide ? "Browse all illustrations" : "Reset filters"}
            </button>
          )}
          <select
            aria-label="Sort illustrations"
            className="min-h-11 bg-surface"
            value={alphabetical ? "az" : "featured"}
            onChange={(e) => setAlphabetical(e.target.value === "az")}
          >
            <option value="featured">Featured</option>
            <option value="az">A–Z</option>
          </select>
          <LayoutSwitch list={list} change={setList} />
        </div>
      </div>
      {!cards.length && (
        <p className="rounded-xl bg-paper p-5">
          {onlySaved && !saved.length
            ? "Save an illustration to revisit it here."
            : "No matches. Try a shorter search or reset the filters."}
        </p>
      )}
      <div ref={grid} className={list ? "grid gap-4" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
        {cards.map((item, index) => {
          const wide = list || results.length === 1;
          const open = () => setViewer({ list: results, index: index });
          const kept = saved.includes(item.title);
          return (
            <article
              key={item.title}
              className={`overflow-hidden rounded-lg border border-line bg-surface ${wide ? "col-span-full grid items-center md:grid-cols-[1fr_2fr]" : "flex flex-col"}`}
            >
              <button
                className="atlas-tools relative block w-full cursor-zoom-in bg-plate p-4 focus-visible:-outline-offset-4"
                aria-label={`View ${item.title}`}
                onClick={open}
              >
                <Image
                  unoptimized
                  src={item.image}
                  width={640}
                  height={330}
                  alt=""
                  className={`w-full object-contain ${wide ? "h-60 md:h-80" : "h-60"}`}
                />
                <span className="absolute top-3 right-3 rounded bg-white p-2 text-[#005d59]">
                  <ClinicalIcon name="expand" />
                </span>
              </button>
              <noscript>
                <Image
                  unoptimized
                  src={item.image}
                  width={640}
                  height={330}
                  alt={item.description}
                  className="h-auto w-full bg-plate p-3"
                />
              </noscript>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">
                  {categories[item.hub]}
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-ink">{item.title}</h3>
                {wide && <p>{item.caption}</p>}
                <p className="text-sm text-muted">{item.review}</p>
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-2 text-base">
                  <Link
                    href={guidePath(item)}
                    prefetch={false}
                    className="py-2 font-semibold text-brand-strong hover:underline"
                  >
                    {item.guide} →
                  </Link>
                  <button
                    className={control + " atlas-tools shrink-0"}
                    aria-label={`Save ${item.title}`}
                    aria-pressed={kept}
                    onClick={() => toggle(item.title)}
                  >
                    <ClinicalIcon name="save" filled={kept} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {limit < results.length && (
        <div className="atlas-tools my-5 text-center">
          <button
            className={control}
            onClick={() => {
              setLimit(limit + 12);
              requestAnimationFrame(() => grid.current?.children[limit]?.querySelector("button")?.focus());
            }}
          >
            Show more illustrations ↓
          </button>
        </div>
      )}
      <p className="atlas-tools mt-4 text-base text-muted">
        Searches and saved figures stay on this page and clear on reload. Illustrations can’t diagnose pain.
      </p>
      {viewer && (
        <Viewer
          {...viewer}
          saved={saved}
          toggle={toggle}
          close={() => {
            setViewer(undefined);
            if (onlySaved) heading.current?.focus();
          }}
        />
      )}
    </section>
  );
}
