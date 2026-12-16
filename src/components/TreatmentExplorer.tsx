"use client";

import Image from "next/image";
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

export default function TreatmentExplorer({ guides, children }: { guides: TreatmentGuide[]; children: ReactNode }) {
  const [topic, setTopic] = useState<Topic | null>(null);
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
      <header className="mt-4 grid grid-cols-[1fr_auto] items-center gap-x-2 rounded-2xl bg-[#103b39] p-5 text-white sm:grid-cols-[2fr_1fr] sm:p-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest">Treatment explorer</p>
          <h1 className="my-3 text-[clamp(2.2rem,5vw,4.25rem)] leading-tight font-semibold tracking-tight">
            Know your <em className="text-[#ffda90]">options</em>
          </h1>
        </div>
        <Image unoptimized loading="eager" src="/valley.svg" width={800} height={360} alt="" className="hidden w-24 min-[23rem]:block sm:row-span-2 sm:w-full" />
        <p className="col-span-full sm:col-span-1">Compare two guides, explore the evidence and bring your questions to a visit.</p>
      </header>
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
              <Image unoptimized loading="eager" src={`/treatments/${group.art}.svg`} alt="" width={340} height={126} className="h-20 w-full object-cover sm:h-28" />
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
          <span role="status">{matches.length ? `${matches.length} ${matches.length === 1 ? "guide" : "guides"}` : "No matches. Try a shorter name."}</span>
          {(query || topic) && <button type="button" className={link} onClick={() => browse(null)}>Show all guides</button>}
        </div>
        <ul className="my-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((g) => (
            <li key={g.href} className="flex flex-col rounded-xl border border-line bg-surface p-4">
              <Link prefetch={false} href={g.href} className="flex justify-between gap-2 py-2 font-semibold text-brand-strong hover:underline">
                {g.title}<span aria-hidden="true">→</span>
              </Link>
              <p className="mb-3 text-base text-muted">{g.blurb}</p>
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
