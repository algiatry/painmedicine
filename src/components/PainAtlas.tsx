"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { regions, type Region } from "@/lib/conditionRegions";
import ArticleEmblem from "./ArticleEmblem";
import styles from "./PainAtlas.module.css";

export type AtlasGuide = {
  title: string;
  slug: string;
  href: string;
  blurb: string;
  description: string;
  review?: string;
  treatments: { title: string; href: string }[];
  figure: ReactNode;
};

function Illustration({ guide }: { guide: AtlasGuide }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const [description, setDescription] = useState("");

  return (
    <>
      <button className={styles.feature} onClick={() => {
        const panel = dialog.current!;
        const desc = panel.querySelector("svg desc");
        setDescription(panel.querySelector("details.journal-transcript") ? "" : desc?.textContent ?? "");
        setZoom(false);
        panel.showModal();
        panel.scrollTop = 0;
      }}>
        <ArticleEmblem slug={guide.slug} className="size-12 shrink-0" />
        <span><small className="block font-normal">View illustration ↗</small>{guide.title}</span>
      </button>
      <dialog ref={dialog} className={styles.modal} aria-labelledby="atlas-figure">
        <div className="sticky top-0 z-10 flex justify-between bg-surface">
          <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>Enlarge</button>
          <button onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        <h3 id="atlas-figure" className="text-3xl font-semibold">{guide.title}</h3>
        <p className="mb-3 text-sm">{guide.review}</p>
        <div className={styles.plate} data-zoom={zoom} data-profile={guide.slug === "migraine"} role="region" aria-label="Guide illustration" tabIndex={0}>
          {guide.figure}
        </div>
        {description && <details><summary className="cursor-pointer py-3 font-semibold">Read illustration as text</summary>{description}</details>}
        <Link prefetch={false} href={guide.href}>Read the full guide →</Link>
      </dialog>
    </>
  );
}

function Results({ guides, area }: { guides: AtlasGuide[]; area: Region | null }) {
  const [query, setQuery] = useState("");
  const [selected, select] = useState<AtlasGuide>();
  const heading = useRef<HTMLHeadingElement>(null);
  const term = query.trim().toLowerCase();
  const list = area
    ? area.slugs.map((slug) => guides.find((guide) => guide.slug === slug)!)
    : guides.filter((g) => (g.title + " " + g.slug.replaceAll("-", " ")).toLowerCase().includes(term));
  const feature = selected ?? list.find((guide) => guide.slug === area?.featured);
  const title = area?.label ?? "All conditions A–Z";

  return (
    <section className={styles.results} id="atlas-results" tabIndex={-1} aria-labelledby="atlas-heading">
      {selected && <button onClick={() => {
        select(undefined);
        requestAnimationFrame(() => document.getElementById("preview-" + selected.slug)?.focus());
      }}>← {title}</button>}
      <p className={styles.kicker} role="status">{selected ? selected.review : <><span className="sr-only">{title} · </span>{list.length} {list.length === 1 ? "condition guide" : "condition guides"}</>}</p>
      <h2 ref={heading} id="atlas-heading" tabIndex={-1}>{selected?.title ?? title}</h2>
      {selected ? (
        <>
          <p>{selected.description}</p>
          <Link className={styles.cta} prefetch={false} href={selected.href}>Read the full guide →</Link>
          {selected.treatments.length > 0 && (
            <>
              <h3 className="mt-4 font-semibold">Treatment guides linked in this article</h3>
              {selected.treatments.map(({ title, href }) => <Link key={href} prefetch={false} href={href}>{title} →</Link>)}
            </>
          )}
        </>
      ) : (
        <>
          <p>Choose a guide to see its illustration and related reading.</p>
          {!area && <input type="search" aria-label="Filter guide previews" placeholder="Filter by name" value={query} onChange={(e) => setQuery(e.target.value)} />}
          {!list.length && <p>No matches. Try a shorter name.</p>}
          {list.map((guide) => (
            <button className={styles.row} key={guide.slug} id={"preview-" + guide.slug} onClick={() => {
              select(guide);
              heading.current?.focus();
              heading.current?.scrollIntoView({ block: "nearest" });
            }}>{guide.title}<span aria-hidden="true">→</span></button>
          ))}
        </>
      )}
      {feature?.figure && <Illustration key={feature.slug} guide={feature} />}
      <a className="lg:hidden" href="#areas">↑ Change body area</a>
    </section>
  );
}

function watchTheme(update: () => void) {
  const media = matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export default function PainAtlas({ guides }: { guides: AtlasGuide[] }) {
  const [area, setArea] = useState<Region | null>(regions[2]);
  const [side, setSide] = useState<"front" | "back">("back");
  const [simple, setSimple] = useState(false);
  const [override, setNight] = useState<boolean>();
  const dark = useSyncExternalStore(watchTheme, () => matchMedia("(prefers-color-scheme: dark)").matches, () => false);
  const night = override ?? dark;
  function choose(region: Region | null) {
    setArea(region);
    if (region?.back && !region.front) setSide("back");
  }

  return (
    <div className={styles.atlas} data-night={night} id="atlas" tabIndex={-1}>
      <header className={styles.hero}>
        <p className={styles.kicker}>Conditions &nbsp; / &nbsp; Illustrated guide</p>
        <h1>Pain <em>Atlas</em></h1>
        <p>Choose an area to explore guides. You don’t need a diagnosis to begin.</p>
      </header>
      <div className={styles.notice}>
        <span>This map can’t assess symptoms or diagnose pain.</span>
        <a href="#urgent-care">When to get urgent care →</a>
      </div>
      <div className={styles.tools}>
        <a href="#conditions-coverage">Browse {guides.length} guides</a>
        <Link href="/illustrations" prefetch={false}>Illustration library</Link>
        <a href="#today">Relief options</a>
        <div className="atlas-tools">
          <button aria-pressed={night} onClick={() => setNight(!night)}>Night mode</button>
          <button aria-pressed={simple} onClick={() => setSimple(!simple)}>Simple view</button>
        </div>
      </div>
      <div className="atlas-tools">
        <div className={styles.grid} data-simple={simple}>
          <section id="areas" tabIndex={-1} aria-label="Body areas">
            <div className="hidden lg:block">
              <h2>Body areas</h2>
              {regions.map((region, i) => (
                <button className={styles.row} key={region.label} aria-pressed={area === region} onClick={() => choose(region)}>
                  <span>{i + 1}</span>{region.label}<span aria-hidden="true">›</span>
                </button>
              ))}
            </div>
            <select className="lg:hidden" aria-label="Body area" value={area?.label ?? ""} onChange={(e) => choose(regions.find((r) => r.label === e.target.value) ?? null)}>
              {regions.map(({ label }, i) => <option key={label} value={label}>{i + 1}. {label}</option>)}
              <option value="">All conditions A–Z</option>
            </select>
            <button className="underline" aria-pressed={!area} onClick={() => choose(null)}>All <span className="hidden lg:inline">conditions </span>A–Z →</button>
          </section>
          {!simple && (
            <div className={styles.map} data-all={!area}>
              {(["front", "back"] as const).map((view) => (
                <button key={view} aria-pressed={view === side} onClick={() => setSide(view)}>{view === "front" ? "Front" : "Back"}</button>
              ))}
              <div className={styles.stage} data-side={side}>
                <Image unoptimized loading="eager" src="/atlas/body.svg" width={660} height={470} alt="" />
                {regions.map((region, i) => {
                  const point = region[side];
                  return point && (
                    <button key={region.label} aria-label={i + 1 + ". " + region.label} aria-pressed={region === area}
                      style={{ left: point[0] / 3.3 + "%", top: point[1] / 4.7 + "%" }}
                      onClick={() => choose(region)}><span>{i + 1}</span></button>
                  );
                })}
              </div>
              <span className="hidden text-sm lg:block">{area?.back && !area[side] ? "Switch to Back to see this area." : "Choose a numbered area or use the list."}</span>
              <a className="lg:hidden" href="#atlas-results">{area?.label ?? "All conditions"} · View guides ↓</a>
            </div>
          )}
          <Results key={area?.label ?? "all"} area={area} guides={guides} />
        </div>
      </div>
    </div>
  );
}
