"use client";

import Image from "next/image";
import ClinicalIcon from "./ClinicalIcon";
import ClinicalBanner from "./ClinicalBanner";
import { GuideImage, FigureLink, LayoutSwitch } from "./LibraryTools";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { comparisonDefaults, approaches, beyondMedication, filterGuides, procedures, safety, type Topic, type TreatmentGuide } from "@/lib/treatmentTopics";
import TreatmentComparison from "./TreatmentComparison";

const shortcuts = [
  ["approaches", "atlas", "Browse", "Explore by approach"],
  ["concerns", "care", "My concerns", "Start with a question"],
  ["compare", "compare", "Compare", "Two guides together"],
  ["visit-list", "plan", "Visit list", "Prepare questions"],
] as const;

const pathways: [string, Topic | null][] = [
  ["I’m looking beyond medication", beyondMedication],
  ["I’ve been offered a procedure", procedures],
  ["I’m concerned about side effects", safety],
];
const link = "inline-block py-2 font-semibold text-brand-strong underline underline-offset-4";
const kicker = "text-xs font-bold uppercase tracking-widest text-brand-strong";
const heading = "text-3xl font-semibold tracking-tight text-ink sm:text-4xl";

export default function TreatmentExplorer({ illustrated, guides, children }: { illustrated: string[]; guides: TreatmentGuide[]; children: ReactNode }) {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [list, setList] = useState(false);
  const [query, setQuery] = useState("");
  const [choices, setChoices] = useState(comparisonDefaults);
  const pair = choices.map((slug) => guides.find((guide) => guide.slug === slug)!);

  function choose(index: number, slug: string) {
    setChoices((current) => current.map((item, i) => i === index ? slug : item));
  }

  const library = useRef<HTMLHeadingElement>(null);
  const matches = filterGuides(guides, topic, query);

  function browse(next: Topic | null) {
    setTopic(next);
    setQuery("");
    goToResults();
  }

  function goToResults() {
    library.current?.focus({ preventScroll: true });
    library.current?.scrollIntoView();
  }

  return (
    <>
      <div className="mt-4">
        <ClinicalBanner art="therapy" title="Treatment Explorer" label="Independent patient education"
          actions={
            <form role="search" aria-label="Treatment guides" className="treatment-control mt-5 flex gap-1 rounded-lg border border-edge bg-surface p-1 text-base text-ink"
              onSubmit={(event) => { event.preventDefault(); setTopic(null); goToResults(); }}>
              <input type="search" autoComplete="off" aria-label="Search treatment guides"
                placeholder={`Search ${guides.length} treatment guides`} value={query}
                onChange={(event) => { setTopic(null); setQuery(event.target.value); }}
                className="min-w-0 flex-1 px-2" />
              <button className="min-h-11 rounded-md bg-evergreen px-3 font-semibold text-white hover:underline">Search</button>
            </form>
          }>
          Explore ways to manage pain, compare options and plan what to ask at your next visit.
        </ClinicalBanner>
        <nav aria-label="Treatment Explorer" className="treatment-control relative mx-2 -mt-4 grid grid-cols-2 gap-1 rounded-xl border border-line bg-surface p-1 text-base shadow-sm md:mx-5 md:grid-cols-4">
          {shortcuts.map(([id, icon, label, hint]) => (
            <a key={id} href={`#${id}`} className="flex items-center gap-2 rounded-lg p-2 font-semibold text-brand-strong hover:bg-note hover:underline sm:p-3">
              <ClinicalIcon name={icon} className="size-5 shrink-0" />
              <span>{label}<span className="hidden text-sm font-normal text-muted lg:block">{hint}</span></span>
            </a>
          ))}
        </nav>
      </div>
      <div className="my-4 grid items-center gap-3 lg:grid-cols-[1fr_auto]">{children}</div>
      <section id="approaches" tabIndex={-1} className="treatment-control scroll-mt-24">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className={heading}>Explore by approach</h2>
          <button type="button" className={link} onClick={() => browse(null)}>All {guides.length} guides</button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {approaches.map((group) => (
            <button type="button" key={group.art} onClick={() => browse(group)} className="flex items-center overflow-hidden rounded-xl border border-line bg-surface text-left hover:border-brand">
              <Image unoptimized src={`/clinical/${group.art}.webp`} alt="" width={116} height={116}
                className="min-h-24 w-[30%] self-stretch object-cover" />
              <span className="flex-1 p-3 font-serif text-xl leading-tight font-semibold wrap-anywhere text-ink">
                {group.label}
                <span className="mt-2 block font-sans text-sm text-brand-strong">{group.slugs.length} {group.slugs.length === 1 ? "guide" : "guides"}</span>
              </span>
              <span aria-hidden="true" className="pe-3 text-brand-strong">→</span>
            </button>
          ))}
        </div>
        <div id="concerns" tabIndex={-1} className="my-5 scroll-mt-24 rounded-xl bg-note p-4">
          <h2 className="mb-2 text-2xl font-semibold text-ink">What’s on your mind?</h2>
          <div className="grid gap-2 text-base md:grid-cols-3">
            {pathways.map(([label, group]) => (
              <button key={label} type="button" onClick={() => browse(group)}
                className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface p-3 text-left font-semibold text-brand-strong hover:border-brand">
                {label}<span aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <TreatmentComparison guides={guides} pair={pair} choose={choose} />
      <section aria-labelledby="treatments-coverage">
        <p className={kicker}>Treatment library</p>
        <div className="my-4 flex flex-wrap items-center justify-between gap-4">
          <h2 className={heading + " scroll-mt-24"} tabIndex={-1} ref={library} id="treatments-coverage">
            {topic?.label ?? (query.trim() ? "Search results" : "All treatments")}
          </h2>
          <input type="search" autoComplete="off" aria-label="Search all guides" placeholder="Search all guides" value={query}
            onChange={(event) => { setTopic(null); setQuery(event.target.value); }}
            className="treatment-control min-h-11 w-full rounded-lg border border-edge bg-surface px-4 py-2 sm:max-w-xs" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <LayoutSwitch list={list} change={setList} />
          <span role="status">{matches.length ? `${matches.length} ${matches.length === 1 ? "guide" : "guides"}` : "No matches. Try a shorter name."}</span>
          {(query || topic) && <button type="button" className={link} onClick={() => browse(null)}>Show all guides</button>}
        </div>
        <ul className={list?"my-5 grid gap-3":"my-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
          {matches.map((g) => (
            <li key={g.href} className="flex flex-col rounded-xl border border-line bg-surface p-4">
              {!list && <GuideImage hub="treatments" slug={g.slug} />}
              <Link prefetch={false} href={g.href} className="flex justify-between gap-2 py-2 font-serif text-2xl font-semibold leading-tight text-ink hover:underline">
                {g.title}<span aria-hidden="true">→</span>
              </Link>
              <p className="mb-3 text-base text-muted">{g.blurb}</p>
              {illustrated.includes(g.slug) && <FigureLink slug={g.slug} title={g.title} />}
              <details className="mb-3 text-base">
                <summary className="min-h-11 cursor-pointer py-2 font-semibold text-brand-strong">Inside this guide</summary>
                {Object.values(g.reading).map(({ id, title }) => (
                  <div key={id}><Link prefetch={false} className={link} href={g.href + "#" + id}>{title}</Link></div>
                ))}
                <Link prefetch={false} className={link} href={g.href + "#refs-heading"}>Sources</Link>
              </details>
              <div className="treatment-control mt-auto flex flex-wrap gap-2 text-base font-semibold text-brand-strong">
                {choices.includes(g.slug) ? (
                  <a className={link} href="#compare">Selected as guide {choices.indexOf(g.slug) + 1} →</a>
                ) : choices.map((_, i) => (
                  <button type="button" key={i} className="min-h-11 rounded-lg border border-edge px-3 hover:border-brand"
                    onClick={() => {
                      choose(i, g.slug);
                      const comparison = document.getElementById("compare");
                      comparison?.focus({ preventScroll: true });
                      comparison?.scrollIntoView();
                    }}>
                    Use as guide {i + 1}<span className="sr-only"> · {g.title}</span>
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <a href="#approaches" className={link + " treatment-control"}>Back to approaches</a>
      </section>
    </>
  );
}
