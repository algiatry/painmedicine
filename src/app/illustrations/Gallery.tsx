"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { atlasAnchor, regions } from "@/lib/conditionRegions";
import {
  guideFromHash,
  filterFigures,
  galleryTopics,
  categories,
  collections,
  figurePath,
  guidePath,
  type Illustration,
} from "@/lib/illustrations";
import { LayoutSwitch } from "@/components/LibraryTools";
import ClinicalIcon from "@/components/ClinicalIcon";
import SearchIcon from "@/components/SearchIcon";
import { plateFor } from "@/components/science/NervePlate";
import { migraineTitle } from "@/components/science/MigrainePlate";
import Viewer from "./Viewer";

const control =
  "inline-flex items-center justify-center gap-1 min-h-11 min-w-11 rounded-md border border-edge bg-surface px-1 sm:px-2 font-semibold text-brand-strong hover:bg-note aria-pressed:border-brand aria-pressed:bg-note";
const featured = [
  collections[1].titles[0],
  collections[0].titles[0],
  collections[0].titles[1],
  collections[2].titles[0],
];

function isInteractive(item: Illustration) {
  return item.title === migraineTitle || !!plateFor(item.title);
}

export default function Gallery({ items }: { items: Illustration[] }) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [list, setList] = useState(false);
  const [alphabetical, setAlphabetical] = useState(false);
  const picker = useRef<HTMLDialogElement>(null);
  const [selectedArea, setArea] = useState("");
  const [onlySaved, setOnlySaved] = useState(false);
  const [interactiveOnly, setInteractiveOnly] = useState(false);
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
  // Use the default catalogue order even while filtering or sorting.
  const numbers = new Map([...new Set([...featured, ...byTitle.keys()])].map((title, i) =>
    [title, String(i + 1).padStart(3, "0")] as const));
  const filterCount = [selectedArea, collection, onlySaved].filter(Boolean).length;
  const matches = filterFigures(pool, {
    region,
    topic: "",
    query,
    saved: onlySaved ? saved : undefined,
    alphabetical,
  });
  const { topics, results } = galleryTopics(interactiveOnly ? matches.filter(isInteractive) : matches, filter);
  const cards = results.slice(0, limit);

  // Resolve only known guide fragments. Keep free-text searches and saves in memory.
  useEffect(() => {
    function followGuide() {
      const match = guideFromHash(items, window.location.hash);
      setGuide(match);
      if (!match) return;
      setFiltersOpen(false);
      setQuery("");
      setCollection(undefined);
      setLimit(12);
      setArea("");
      setOnlySaved(false);
      setInteractiveOnly(false);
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
    setFiltersOpen(false);
    setQuery("");
    setCollection(undefined);
    setFilter("");
    setArea("");
    setOnlySaved(false);
    setInteractiveOnly(false);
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
      <div className="atlas-tools relative mx-1 -mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2 rounded-lg border border-line bg-surface p-2 sm:-mt-4 sm:p-3 text-base shadow-sm sm:mx-4 lg:grid-cols-[2fr_1fr_auto_auto]">
        <label className="flex min-w-0 min-h-11 items-center gap-2 rounded-md border border-edge px-2">
          <SearchIcon className="size-5 shrink-0" />
          <input
            type="search"
            autoComplete="off"
            aria-label="Search illustrations"
            placeholder="Search illustrations"
            className="min-h-11 w-full min-w-0"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(12);
            }}
          />
        </label>
        <button
          className={control + " px-3 lg:hidden"}
          aria-expanded={filtersOpen}
          aria-controls="illustration-filters"
          onClick={() => setFiltersOpen(!filtersOpen)}
        >
          Filters{filterCount > 0 && ` (${filterCount})`}
          <span aria-hidden="true">{filtersOpen ? "−" : "+"}</span>
        </button>
        <div id="illustration-filters"
          className={`col-span-full grid-cols-2 gap-2 lg:contents ${filtersOpen ? "grid" : "hidden"}`}>
          <select
            aria-label="Body area"
            className={control + " col-span-full w-full min-w-0 lg:col-auto"}
            value={selectedArea}
            onChange={(e) => {
              setArea(e.target.value);
              if (e.target.value) setFilter("");
              setLimit(12);
            }}
          >
            <option value="">All body areas</option>
            {regions.map((area) => (
              <option key={area.label}>{area.label}</option>
            ))}
          </select>
          <button className={control + " max-lg:hidden"} aria-haspopup="dialog" onClick={() => picker.current?.showModal()}>
            <ClinicalIcon name="layers" /> Learning paths
          </button>
          <button
            className={control + " col-span-full lg:col-auto"}
            aria-pressed={onlySaved}
            onClick={() => {
              setOnlySaved(!onlySaved);
              setLimit(12);
            }}
          >
            <ClinicalIcon name="save" filled={onlySaved} /> Saved ({saved.length})
          </button>
        </div>
      </div>
      <div className="atlas-tools mt-5 flex flex-wrap items-center gap-x-1 gap-y-1 border-b border-line pb-3 text-sm sm:gap-x-2 sm:text-base"
        role="group" aria-label="Illustration topics">
        {topics.map(({ key, label, count }) => (
          <button
            key={key}
            aria-pressed={filter === key}
            disabled={!count && !!key && filter !== key}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2.5 font-semibold text-brand-strong hover:bg-note aria-pressed:bg-brand-strong aria-pressed:text-surface disabled:text-muted disabled:hover:bg-transparent sm:px-3"
            onClick={() => {
              setFilter(key);
              setLimit(12);
            }}
          >
            {label} <span className="font-mono text-xs tabular-nums">{count}</span>
          </button>
        ))}
        <button
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-edge px-3 font-semibold text-brand-strong hover:bg-note aria-pressed:border-brand aria-pressed:bg-note lg:ml-auto"
          aria-pressed={interactiveOnly}
          onClick={() => {
            setInteractiveOnly(!interactiveOnly);
            setLimit(12);
          }}
        >
          <span aria-hidden="true">{interactiveOnly ? "✓" : "◇"}</span>
          Interactive only
        </button>
      </div>
      <button className={control + " atlas-tools mt-3 w-full lg:hidden"} aria-haspopup="dialog"
        onClick={() => picker.current?.showModal()}>
        <ClinicalIcon name="layers" /> Browse {collections.length} learning paths
      </button>
      <dialog
        ref={picker}
        aria-labelledby="collection-title"
        className="m-auto max-h-[90dvh] w-[94%] max-w-3xl overflow-y-auto overscroll-contain rounded-lg bg-surface px-4 pb-4 text-ink backdrop:bg-slate-950/70"
      >
        <div className="sticky top-0 z-10 mb-3 flex items-center justify-between gap-2 border-b border-line bg-surface py-3">
          <h2 id="collection-title" className="text-2xl font-semibold">
            Learning paths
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
              className="flex min-h-11 flex-col items-start justify-between gap-2 rounded-lg border border-edge p-4 text-left text-brand-strong hover:bg-note aria-pressed:bg-note"
              onClick={() => {
                picker.current?.close();
                reset();
                setCollection(series);
                requestAnimationFrame(() => heading.current?.scrollIntoView({ block: "start" }));
              }}
            >
              <span className="font-serif text-xl text-ink">{series.question}</span>
              <span className="text-sm font-semibold">{series.titles.length} steps →</span>
            </button>
          ))}
        </div>
      </dialog>
      {region && (
        <p className="mt-3 text-muted">
          Showing illustrations from condition guides covering this area.{" "}
          <Link href={`/conditions#${atlasAnchor(region)}`} prefetch={false}
            className="inline-block py-2 font-semibold text-brand-strong underline underline-offset-4">
            Explore {region.label.toLowerCase()} in the Pain Atlas →
          </Link>
        </p>
      )}
      <div className="my-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 sm:my-4">
        <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 text-xl sm:text-3xl font-semibold tracking-tight text-ink">
          {guide
            ? `Illustrations from ${guide.guide}`
            : (collection?.question ?? (onlySaved ? "Saved illustrations" : ""))}
          <span className="block" role="status">
            {results.length} {results.length === 1 ? "illustration" : "illustrations"}
          </span>
        </h2>
        <div className="atlas-tools flex flex-wrap items-center gap-1 text-sm sm:gap-2 sm:text-base">
          {(query || filter || interactiveOnly || region || collection || guide || onlySaved) && (
            <button className="min-h-11 font-semibold text-brand-strong underline" onClick={reset}>
              {guide ? "Browse all illustrations" : "Reset filters"}
            </button>
          )}
          <select
            aria-label="Sort illustrations"
            className="min-h-11 bg-transparent text-ink"
            value={alphabetical ? "az" : "featured"}
            onChange={(e) => setAlphabetical(e.target.value === "az")}
          >
            <option value="featured">Featured</option>
            <option value="az">A–Z</option>
          </select>
          <LayoutSwitch list={list} change={setList} />
        </div>
      </div>
      {collection && (
        <Link prefetch={false} className="mb-5 inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4"
          href={figurePath({ title: collection.titles[0] })}>
          Start the full path · {collection.titles.length} steps →
        </Link>
      )}
      {!cards.length && (
        <p className="rounded-xl bg-paper p-5">
          {onlySaved && !saved.length
            ? "Save an illustration to revisit it here."
            : "No matches. Try a shorter search or reset the filters."}
        </p>
      )}
      <div ref={grid} className={list ? "grid gap-4" : "grid gap-6 sm:grid-cols-2 lg:gap-8"}>
        {cards.map((item, index) => {
          const interactive = isInteractive(item);
          const wide = list || results.length === 1;
          const open = () => setViewer({ list: results, index: index });
          const kept = saved.includes(item.title);
          return (
            <article
              key={item.title}
              className={`min-w-0 overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-brand-strong focus-within:border-brand-strong ${wide ? "col-span-full grid items-center md:grid-cols-[2fr_3fr]" : "flex flex-col"}`}
            >
              <button
                className="atlas-tools group block w-full cursor-zoom-in bg-plate px-2 pb-3 sm:px-4 sm:pb-4 focus-visible:-outline-offset-4"
                aria-label={`View ${item.title}${interactive ? ", interactive" : ""}`}
                onClick={open}
              >
                <span className="flex items-center gap-2 px-1 py-2 text-xs font-semibold text-[#315363]">
                  <span className="font-mono tracking-wide">FIG. {numbers.get(item.title)}</span>
                  {interactive && <span className="rounded-full border border-[#accdc8] bg-[#e1f3ee] px-2 py-1 text-[#00534b]">Interactive</span>}
                  <span className="ml-auto rounded-full bg-white/70 p-2 text-[#005d59] group-hover:bg-white group-focus-visible:bg-white">
                    <ClinicalIcon name="expand" />
                  </span>
                </span>
                <Image
                  unoptimized
                  src={item.image}
                  width={640}
                  height={330}
                  alt=""
                  className={`w-full object-contain ${wide ? "h-72 md:h-96" : "h-72 md:h-80 lg:h-96"}`}
                />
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
              <div className="flex flex-1 flex-col gap-3 px-4 pt-4 pb-3 lg:px-6 lg:pt-5">
                <p className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-xs font-bold uppercase tracking-widest text-brand-strong">
                  {categories[item.hub]}
                  <span className="text-sm font-normal normal-case tracking-normal text-muted">{item.review}</span>
                </p>
                <h3 className="font-serif text-[1.375rem] lg:text-[1.625rem] leading-tight font-semibold tracking-tight text-ink">
                  <Link href={figurePath(item)} prefetch={false} className="hover:underline underline-offset-4">{item.title}</Link>
                </h3>
                {wide && <p>{item.caption}</p>}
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
            Show {Math.min(12, results.length - limit)} more ↓
          </button>
          <p className="mt-2 text-sm text-muted">Showing {cards.length} of {results.length}</p>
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
