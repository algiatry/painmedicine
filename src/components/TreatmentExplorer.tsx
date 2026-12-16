"use client";

import ClinicalBanner from "./ClinicalBanner";
import { GuideImage, FigureLink, LayoutSwitch } from "./LibraryTools";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { comparisonDefaults, approaches, beyondMedication, filterGuides, procedures, safety, type Topic, type TreatmentGuide } from "@/lib/treatmentTopics";
import TreatmentComparison from "./TreatmentComparison";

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
    library.current?.focus({ preventScroll: true });
    library.current?.scrollIntoView();
  }

  return (
    <>
      <div className="mt-4">
        <ClinicalBanner art="therapy" title="Treatments" label="Patient guides">
          Compare two guides, explore the evidence and bring your questions to a visit.
        </ClinicalBanner>
        <div className="flex flex-wrap gap-x-6 rounded-b-lg border border-line p-3 font-semibold text-brand-strong">
          <a href="#treatments-coverage" className={link}>Browse {guides.length} guides</a>
          <a href="#compare" className={link}>Compare treatments</a>
          <a href="#approaches" className={link}>Explore by approach</a>
        </div>
      </div>
      <div className="my-4 grid items-center gap-3 lg:grid-cols-[1fr_auto]">{children}</div>
      <TreatmentComparison guides={guides} pair={pair} choose={choose} />
      <section id="approaches" tabIndex={-1} className="treatment-control scroll-mt-24">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className={heading}>Explore by approach</h2>
          <button type="button" className={link} onClick={() => browse(null)}>All {guides.length} guides</button>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {approaches.map((group) => (
            <button type="button" key={group.art} onClick={() => browse(group)} className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface text-left hover:border-brand">
              <span className="w-full p-3 font-semibold wrap-anywhere text-ink sm:p-4">{group.label}</span>
            </button>
          ))}
        </div>
        <div className="my-5 flex flex-wrap gap-x-6">
          {pathways.map(([label, group]) => (
            <button key={label} type="button" onClick={() => browse(group)} className={link}>{label}</button>
          ))}
        </div>
      </section>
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
