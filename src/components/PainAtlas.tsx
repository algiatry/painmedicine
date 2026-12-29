"use client";

import ClinicalBanner from "./ClinicalBanner";
import ClinicalIcon from "./ClinicalIcon";
import { guideCover } from "@/lib/guideCover";
import { guideAnchor } from "@/lib/illustrations";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { atlasAnchor, atlasRegion, regions, type Region } from "@/lib/conditionRegions";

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
  illustrations: { title: string; href: string; image: string }[];
};

function Illustration({ guide }: { guide: AtlasGuide }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const [description, setDescription] = useState("");

  return (
    <>
      <button
        aria-haspopup="dialog"
        className={styles.feature}
        onClick={() => {
          const panel = dialog.current!;
          const desc = panel.querySelector("svg desc");
          setDescription(panel.querySelector("details.journal-transcript") ? "" : (desc?.textContent ?? ""));
          setZoom(false);
          panel.showModal();
          panel.scrollTop = 0;
        }}
      >
        <ClinicalIcon name="expand" />
        View illustration
      </button>
      <dialog ref={dialog} className={styles.modal} aria-labelledby="atlas-figure">
        <div className="sticky top-0 z-10 flex justify-between bg-surface">
          <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
            Enlarge
          </button>
          <button onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        <h3 id="atlas-figure" className="text-3xl font-semibold">
          {guide.title}
        </h3>
        <p className="mb-3 text-sm">{guide.review}</p>
        <div
          className={styles.plate}
          data-zoom={zoom}
          data-profile={guide.slug === "migraine"}
          role="region"
          aria-label="Guide illustration"
          tabIndex={0}
        >
          {guide.figure}
        </div>
        {description && (
          <details>
            <summary className="cursor-pointer py-3 font-semibold">Read illustration as text</summary>
            {description}
          </details>
        )}
        <Link prefetch={false} href={guide.href}>
          Read the full guide →
        </Link>
        <Link prefetch={false} href={`/illustrations#${guideAnchor(guide.slug)}`}>
          All illustrations for this guide →
        </Link>
      </dialog>
    </>
  );
}

function RegionalFigures({ guides }: { guides: AtlasGuide[] }) {
  return (
    <div className={styles.gallery}>
      <p className="text-sm">These illustrations come from guides that discuss this area.</p>
      {guides.map(guide => (
        <section key={guide.slug}>
          <h3><Link prefetch={false} href={guide.href}>{guide.title} →</Link></h3>
          <p className="mb-2 text-sm">{guide.review}</p>
          {guide.illustrations.map(figure => (
            <Link key={figure.href} className={styles.thumbnail} prefetch={false} href={figure.href}>
              <Image unoptimized width={100} height={80} src={figure.image} alt="" />
              <span>{figure.title}</span>
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}

function Results({ guides, area, showFigures, changeView }: {
  guides: AtlasGuide[];
  area: Region | null;
  showFigures: boolean;
  changeView: (active: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const [selected, select] = useState<AtlasGuide>();
  const heading = useRef<HTMLHeadingElement>(null);
  const term = query.trim().toLowerCase();
  const list = area
    ? area.slugs.map((slug) => guides.find((guide) => guide.slug === slug)!)
    : guides.filter((g) => (g.title + " " + g.slug.replaceAll("-", " ")).toLowerCase().includes(term));
  const feature = selected ?? list.find((guide) => guide.slug === area?.featured);
  const count = list.reduce((sum, guide) => sum + guide.illustrations.length, 0);
  const title = area?.label ?? "All conditions A–Z";

  return (
    <section className={styles.results} id="atlas-results" tabIndex={-1} aria-labelledby="atlas-heading">
      <div className={styles.body}>
        <p className={styles.kicker} role="status">
          <span className="sr-only">{title} · </span>
          {list.length} {list.length === 1 ? "condition guide" : "condition guides"}
          {area && <> · {count} {count === 1 ? "illustration" : "illustrations"}</>}
        </p>
        <h2 id="atlas-heading">{title}</h2>
        {area && (
          <div role="group" aria-label="Explore this area" className={styles.views}>
            <button aria-pressed={!showFigures} onClick={() => changeView(false)}>Guides</button>
            <button aria-pressed={showFigures} onClick={() => changeView(true)}>Illustrations</button>
          </div>
        )}
        {feature && !showFigures && (
          <Image
            unoptimized
            src={guideCover({ hub: "conditions", slug: feature.slug })}
            width={380}
            height={150}
            alt=""
            className={styles.cover}
          />
        )}
        {showFigures && <RegionalFigures guides={list} />}
        {!area && (
          <input
            type="search"
            autoComplete="off"
            aria-label="Filter guide previews"
            placeholder="Filter by name"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              select(undefined);
            }}
          />
        )}
        {!list.length && <p>No matches. Try a shorter name.</p>}
        <div hidden={showFigures} className={styles.options} role="group" aria-label="Choose a guide">
          {list.map((guide) => (
            <button
              key={guide.slug}
              className={styles.row}
              aria-pressed={feature === guide}
              onClick={() => {
                select(guide);
                if (!area) requestAnimationFrame(() => heading.current?.focus());
              }}
            >
              {guide.title}
              <span aria-hidden="true">{feature === guide ? "⌄" : "→"}</span>
            </button>
          ))}
        </div>
        {feature && !showFigures && (
          <div>
            <div aria-live="polite" aria-atomic="true">
              <h3 tabIndex={-1} ref={heading} className="mt-4 scroll-mt-28 font-semibold">
                {feature.title}
              </h3>
              <p className="my-2 text-base">{feature.description}</p>
              <p className="mb-3 text-sm font-semibold">{feature.review}</p>
            </div>
            <Link className={styles.cta} prefetch={false} href={feature.href}>
              Read the full guide →
            </Link>
            {feature.figure && <Illustration key={feature.slug} guide={feature} />}
            {feature.treatments.length > 0 && (
              <details key={feature.slug} className={styles.related}>
                <summary>Treatment guides ({feature.treatments.length})</summary>
                <p className="text-base">Linked in this article</p>
                {feature.treatments.map(({ title, href }) => (
                  <Link key={href} href={href} prefetch={false}>
                    {title} →
                  </Link>
                ))}
                <Link href="/treatments" prefetch={false}>Open Treatment Explorer →</Link>
              </details>
            )}
            {!area && <a href="#atlas-results">↑ Back to conditions</a>}
          </div>
        )}
        <a className="lg:hidden" href="#areas">
          ↑ Change body area
        </a>
      </div>
    </section>
  );
}

type Side = "front" | "back";
const sides = ["front", "back"] as const;

function BodyMap({ side, area, choose }: { side: Side; area: Region | null; choose: (region: Region) => void }) {
  return (
    <div
      className={styles.stage}
      data-side={side}
      role="group"
      aria-label={side === "front" ? "Front view" : "Back view"}
    >
      <Image unoptimized loading="eager" src="/atlas/body.svg" width={660} height={470} alt="" />
      {regions.map((region) => {
        const point = region[side];
        if (!point || !region.marker) return null;
        const { label, edge } = region.marker;
        const distance = edge === "left" ? point[0] : 330 - point[0];
        return (
          <button
            key={region.label}
            aria-label={region.label.startsWith(label + " ") ? region.label : label + " · " + region.label}
            aria-pressed={region === area}
            data-edge={edge}
            style={{ top: point[1] / 4.7 + "%", width: `calc(${distance / 3.3}% + 22px)` }}
            onClick={() => choose(region)}
          >
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

function MapPanel({
  area,
  side,
  setSide,
  choose,
}: {
  area: Region;
  side: Side;
  setSide: (s: Side) => void;
  choose: (region: Region) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [compare, setCompare] = useState(false);
  const controls = (
    <div className={styles.switcher}>
      {sides.map((view) => (
        <button key={view} aria-pressed={side === view} onClick={() => setSide(view)}>
          {view === "front" ? "Front" : "Back"}
        </button>
      ))}
    </div>
  );
  const hint = !area.marker
    ? "Widespread pain has no single marker."
    : !area[side]
      ? "Switch to Back to see this area."
      : "Choose a marker or use the body area list.";
  function open(both: boolean) {
    setCompare(both);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  return (
    <div className={styles.map}>
      <div className={styles.controls}>
        {controls}
        <button aria-label="Enlarge map" aria-haspopup="dialog" onClick={() => open(false)}>
          <ClinicalIcon name="expand" />
        </button>
      </div>
      <BodyMap
        side={side}
        area={area}
        choose={(region) => {
          choose(region);
          if (matchMedia("(width < 40rem)").matches) {
            requestAnimationFrame(() => document.getElementById("atlas-results")?.focus());
          }
        }}
      />
      <p className="text-sm" role="status">
        {hint}
      </p>
      <button className={styles.feature} aria-haspopup="dialog" onClick={() => open(true)}>
        <ClinicalIcon name="compare" />
        Compare front and back
      </button>
      <a className="lg:hidden" href="#atlas-results">
        {area.label} · View results ↓
      </a>
      <dialog ref={dialog} className={styles.modal} aria-labelledby="map-heading">
        <div className={styles.dialogBar}>
          <h2 id="map-heading">{compare ? "Compare views" : "Body map"}</h2>
          <button onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        {compare ? (
          <div className={styles.comparison}>
            {sides.map((view) => (
              <div key={view}>
                <h3 className="font-semibold">{view === "front" ? "Front" : "Back"}</h3>
                <BodyMap area={area} side={view} choose={choose} />
              </div>
            ))}
          </div>
        ) : (
          <>
            {controls}
            <BodyMap side={side} area={area} choose={choose} />
            <p>{hint}</p>
          </>
        )}
        <button
          className={styles.cta}
          onClick={() => {
            dialog.current?.close();
            document.getElementById("atlas-results")?.focus();
          }}
        >
          {area.label} · View results →
        </button>
      </dialog>
    </div>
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
  const dark = useSyncExternalStore(
    watchTheme,
    () => matchMedia("(prefers-color-scheme: dark)").matches,
    () => false,
  );
  const night = override ?? dark;
  const [illustrated, setIllustrated] = useState(false);
  useEffect(() => {
    function followArea() {
      const target = atlasRegion(window.location.hash);
      if (!target) return;
      setArea(target);
      setSide(target.front ? "front" : "back");
      setIllustrated(true);
      requestAnimationFrame(() => {
        const panel = document.getElementById("atlas-results");
        panel?.focus({ preventScroll: true });
        panel?.scrollIntoView({ block: "start" });
      });
    }
    const frame = requestAnimationFrame(followArea);
    window.addEventListener("hashchange", followArea);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", followArea);
    };
  }, []);

  function clearAreaLink() {
    if (atlasRegion(window.location.hash)) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
  }

  function choose(region: Region | null) {
    clearAreaLink();
    if (!region) setIllustrated(false);
    setArea(region);
    if (region?.back && !region.front) setSide("back");
  }

  return (
    <div className={styles.atlas} data-night={night} id="atlas" tabIndex={-1}>
      <ClinicalBanner art="brain" title="Pain Atlas" label="Conditions · Interactive guide">
        Where do you feel pain? Choose a body area to explore conditions, illustrations and treatments.
      </ClinicalBanner>
      <div className={styles.notice}>
        <span>This map can’t assess symptoms or diagnose pain.</span>
        <a href="#urgent-care">When to get urgent care →</a>
      </div>
      <div className={styles.tools}>
        <a href="#conditions-coverage">Browse {guides.length} guides</a>
        <Link href="/illustrations" prefetch={false}>
          Illustration library
        </Link>
        <a href="#today">Relief options</a>
        <div className="atlas-tools">
          <button aria-pressed={night} onClick={() => setNight(!night)}>
            Night mode
          </button>
          <button aria-pressed={simple} onClick={() => setSimple(!simple)}>
            Simple view
          </button>
        </div>
      </div>
      <div className="atlas-tools">
        <div className={styles.grid} data-simple={simple} data-all={!area}>
          <section id="areas" tabIndex={-1} aria-label="Body areas">
            <div className={styles.areas}>
              <h2>Body areas</h2>
              {regions.map((region) => (
                <button
                  className={styles.row}
                  key={region.label}
                  id={atlasAnchor(region)}
                  aria-pressed={area === region}
                  onClick={() => choose(region)}
                >
                  {!simple && <Image src={`/clinical/${region.art}.webp`} alt="" width={48} height={48} />}
                  <span>
                    {region.label}
                    <small className="block font-normal">
                      {region.slugs.length} {region.slugs.length === 1 ? "guide" : "guides"}
                    </small>
                  </span>
                </button>
              ))}
            </div>
            <select
              className="lg:hidden"
              aria-label="Body area"
              value={area?.label ?? ""}
              onChange={(e) => choose(regions.find((r) => r.label === e.target.value) ?? null)}
            >
              {regions.map(({ label }) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
              <option value="">All conditions A–Z</option>
            </select>
            <button className="underline" aria-pressed={!area} onClick={() => choose(null)}>
              All <span className="hidden lg:inline">conditions </span>A–Z →
            </button>
          </section>
          {!simple && area && <MapPanel area={area} side={side} setSide={setSide} choose={choose} />}
          <Results key={area?.label ?? "all"} area={area} guides={guides}
            showFigures={!!area && illustrated}
            changeView={active => {
              clearAreaLink();
              setIllustrated(active);
            }} />
        </div>
      </div>
    </div>
  );
}
