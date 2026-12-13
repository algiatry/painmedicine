"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { approaches, beyondMedication, filterGuides, procedures, safety, type Topic, type TreatmentGuide } from "@/lib/treatmentTopics";
import { TREATMENT_COMPARISON } from "@/lib/site";

const pathways: [string, Topic | null][] = [
  ["I want to see all my options", null],
  ["I’m looking beyond medication", beyondMedication],
  ["I’ve been offered a procedure", procedures],
  ["I’m concerned about side effects", safety],
];
const link = "inline-block py-2 font-semibold text-brand-strong underline underline-offset-4";
const kicker = "text-xs font-bold uppercase tracking-widest text-brand-strong";
const heading = "text-3xl font-semibold tracking-tight text-ink sm:text-4xl";

function Comparison({ guides }: { guides: TreatmentGuide[] }) {
  const [choices, setChoices] = useState(["movement-as-medicine", "cbt-and-mindfulness-for-pain"]);
  return (
    <section id="compare" className="my-10 grid scroll-mt-24 items-start gap-5 rounded-2xl bg-[#103d3c] p-5 text-white forced-colors:bg-[Canvas] forced-colors:text-[CanvasText] sm:p-8 lg:grid-cols-3">
      <div className="space-y-4">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Two guides, side by side</h2>
        <p>Choose two topics. Open a guide to explore its evidence, benefits and risks.</p>
        <Link href={TREATMENT_COMPARISON.href} className="inline-block font-semibold text-teal-100 forced-colors:text-[LinkText] underline underline-offset-4">
          {TREATMENT_COMPARISON.label}
        </Link>
      </div>
      {choices.map((slug, index) => {
        const guide = guides.find((item) => item.slug === slug);
        if (!guide) return null;
        return (
          <div key={index} className="min-w-0 self-stretch rounded-xl bg-surface p-4 text-body">
            <label className="treatment-control block">
              <span className={kicker}>Guide {index + 1}</span>
              <select
                className="my-2 block min-h-11 w-full rounded-lg border border-edge bg-surface p-2 text-base"
                value={slug}
                onChange={(event) => setChoices(choices.map((s, i) => i === index ? event.target.value : s))}
              >
                {guides.map((g) => (
                  <option key={g.slug} value={g.slug} disabled={g.slug === choices[1 - index]}>{g.title}</option>
                ))}
              </select>
            </label>
            <div aria-live="polite" className="wrap-anywhere">
              <h3 className="font-semibold text-ink">{guide.title}</h3>
              <p className="my-2">{guide.blurb}</p>
            </div>
            {guide.questions.length > 0 && (
              <details key={slug}>
                <summary className="min-h-11 cursor-pointer py-2 font-semibold text-brand-strong">Inside this guide</summary>
                {guide.questions.map((q, i) => (
                  <Link key={q} href={`${guide.href}#guide-question-${i + 1}`} className="block py-2 text-brand-strong underline">{q}</Link>
                ))}
              </details>
            )}
            <Link href={guide.href} className={link}>Read guide<span className="sr-only"> {guide.title}</span></Link>
          </div>
        );
      })}
    </section>
  );
}

export default function TreatmentExplorer({ guides, children }: { guides: TreatmentGuide[]; children: ReactNode }) {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [query, setQuery] = useState("");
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
      <header className="grid items-center gap-6 py-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div className="space-y-4">
          <p className={kicker}>Treatments · Patient guide</p>
          <h1 className="text-[clamp(2.35rem,5vw,4.25rem)] leading-tight font-semibold tracking-tight text-ink">
            What are my <span className="block text-brand">options for relief?</span>
          </h1>
          <p>Explore approaches to pain relief, compare what’s involved and find questions to bring to your next visit.</p>
          <div className="flex flex-wrap gap-3">
            <a href="#approaches" className="treatment-control rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white hover:bg-teal-800">Explore treatments</a>
            <a href="#compare" className="rounded-lg border border-brand px-4 py-3 font-semibold text-brand-strong hover:underline">Compare guides</a>
          </div>
          {children}
        </div>
        <aside className="treatment-control rounded-2xl bg-[#e3f1ea] p-6 dark:bg-note">
          <h2 className="mb-3 text-2xl font-semibold text-ink">Start with what matters to you</h2>
          {pathways.map(([label, group]) => (
            <button key={label} type="button" onClick={() => browse(group)} className="flex w-full justify-between gap-2 border-b border-edge py-3 text-left font-semibold text-brand-strong hover:underline">
              {label}<span aria-hidden="true">→</span>
            </button>
          ))}
          <Link href="/visit-checklist" className={link}>I’m preparing for an appointment</Link>
        </aside>
      </header>
      <section id="approaches" className="treatment-control scroll-mt-24">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className={heading}>Explore by approach</h2>
          <button type="button" className={link} onClick={() => browse(null)}>All {guides.length} guides</button>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {approaches.map((group) => (
            <button type="button" key={group.art} onClick={() => browse(group)} className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface text-left hover:border-brand">
              <Image unoptimized src={`/treatments/${group.art}.svg`} alt="" width={340} height={126} className="h-20 w-full object-cover sm:h-28" />
              <span className="w-full p-3 font-semibold wrap-anywhere text-ink sm:p-4">{group.label}</span>
            </button>
          ))}
        </div>
      </section>
      <Comparison guides={guides} />
      <section aria-labelledby="treatments-coverage">
        <p className={kicker}>Treatment library</p>
        <div className="my-4 flex flex-wrap items-center justify-between gap-4">
          <h2 className={heading + " scroll-mt-24"} tabIndex={-1} ref={library} id="treatments-coverage">
            {topic?.label ?? (query.trim() ? "Search results" : "All treatments")}
          </h2>
          <input type="search" aria-label="Search all guides" placeholder="Search all guides" value={query}
            onChange={(event) => { setTopic(null); setQuery(event.target.value); }}
            className="treatment-control min-h-11 w-full rounded-lg border border-edge bg-surface px-4 py-2 sm:max-w-xs" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span role="status">{matches.length ? `${matches.length} ${matches.length === 1 ? "guide" : "guides"}` : "No matches. Try a shorter name."}</span>
          {(query || topic) && <button type="button" className={link} onClick={() => browse(null)}>Show all guides</button>}
        </div>
        <ul className="my-5 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((g) => (
            <li key={g.href} className="border-b border-line">
              <Link href={g.href} className="flex justify-between gap-2 py-4 font-semibold text-brand-strong hover:underline">
                {g.title}<span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <a href="#approaches" className={link + " treatment-control"}>Back to approaches</a>
      </section>
    </>
  );
}
