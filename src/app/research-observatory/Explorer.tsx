"use client";

import Image from "next/image";
import ResearchProfileLink from "@/components/ResearchProfileLink";
import { findRegisteredStudy, researchTopics, studySource, studyTitle } from "@/lib/researchTopics";
import Link from "next/link";
import { useRef, useState } from "react";
import { digest, filters, limits, results, searchResearch, stages, stageNotes, topics, views } from "@/lib/observatory";
import styles from "./explorer.module.css";

const button = "min-h-11 rounded-xl border border-edge bg-surface font-semibold text-brand-strong hover:border-brand hover:underline aria-pressed:bg-teal-800 aria-pressed:text-white forced-colors:aria-pressed:outline";
const link = "inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4";
const date = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

function StageChart({ choose }: { choose: (index: number) => void }) {
  return (
    <div className={styles.controls + " rounded-2xl border border-line bg-surface p-5"}>
      <p className="text-sm font-bold uppercase tracking-widest text-brand-strong">{results(1, 0).length} tracked programs</p>
      <h3 className="mb-3 text-2xl font-bold text-ink">Explore by stage</h3>
      {stages.map((stage, i) => {
        const count = results(1, i + 1).length;
        return (
          <button key={stage} onClick={() => choose(i + 1)}
            className="grid min-h-12 w-full grid-cols-[1fr_2rem_32%] items-center border-t border-line text-left font-semibold hover:underline">
            {stage}<span>{count}</span>
            <span aria-hidden className="flex gap-1">
              {Array.from({ length: count }, (_, j) => (
                <span key={j} className={"h-2 w-1/5 rounded-full " + (stage === "Approved" ? "bg-amber-600" :
                  stage === "Discontinued" ? "bg-slate-500" : "bg-brand")} />
              ))}
            </span>
          </button>
        );
      })}
      <p className="mt-3 text-sm">{stageNotes[0]}</p>
    </div>
  );
}

export default function Explorer({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const match = findRegisteredStudy(query);
  const search = match ? { items: [match.item], groups: [] } : query ? searchResearch(query) : null;
  const [view, setView] = useState(0);
  const [choices, setChoices] = useState([0, 0, 0]);
  const [expanded, setExpanded] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const selected = choices[view];
  const items = search?.items ?? results(view, selected);
  const topic = topics[selected];
  const comparison = researchTopics.find(page => page.topic === topic);
  const allOpen = items.every(item => expanded.includes(item.name));

  function select(next: number, filter = choices[next], jump = false) {
    setQuery("");
    if (input.current) input.current.value = "";
    setView(next);
    setChoices(previous => previous.map((old, index) => index === next ? filter : old));
    setExpanded([]);
    if (jump) focusResults();
  }

  function focusResults() {
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView();
    });
  }

  return (
    <>
      <header className={styles.hero + " text-white"}>
        <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-14">
          <Link href="/future-of-pain-medicine" className="text-sm font-bold uppercase tracking-widest text-sunlight underline">Research hub</Link>
          <h1 className="my-4 text-[clamp(2.3rem,6vw,4.75rem)] leading-[1.04] tracking-tight">
            Pain Research <span className="block">Observatory</span>
          </h1>
          <p className="max-w-md text-lg">Follow a treatment, explore a condition or find out what a study actually measured.</p>
          <form role="search" aria-label="Research" className={styles.controls + " mt-6 flex max-w-md rounded-full bg-white p-1 text-slate-900"}
            onSubmit={event => {
              event.preventDefault();
              const text = input.current?.value.trim();
              if (!text) return;
              setQuery(text);
              setExpanded([]);
              focusResults();
            }}>
            <input ref={input} required type="search" autoComplete="off" maxLength={100} aria-label="Search research"
              placeholder="Try VX-993 or an NCT number" className="min-w-0 flex-1 rounded-full px-3 text-base" />
            <button className="min-h-12 rounded-full bg-[#ffd098] px-5 font-bold hover:underline">Search</button>
          </form>
        </div>
      </header>
      <div className="mx-auto max-w-6xl space-y-5 px-4 pb-7 sm:px-6">
        <div ref={controls} role="group" aria-label="Research views"
          className={styles.controls + " flex scroll-mt-28 justify-between gap-2 border-b border-line sm:justify-start sm:gap-8"}>
          {["Updates", "Stages", "Conditions"].map((name, index) => (
            <button key={name} aria-pressed={!search && view === index} onClick={() => select(index)}
              className="border-b-4 border-transparent py-4 font-bold hover:underline aria-pressed:border-brand aria-pressed:text-brand-strong forced-colors:aria-pressed:outline">
              {name}
            </button>
          ))}
        </div>
        {children}
        <noscript>All digest entries are below. The full tracker lists all stages and conditions.</noscript>
        <section className="space-y-4">
          <h2 ref={heading} tabIndex={-1} className="scroll-mt-28 text-3xl font-bold text-ink">{search ? "Search results" : views[view].title}</h2>
          {search ? (
            <div>
              <p>Results for “{query}”</p>
              {match && <Link className={link} href={match.path}>View {studyTitle(match.study)} · {match.study.id} →</Link>}
              {search.groups.map(group => (
                <button key={group.name} className={link + " mr-4"} onClick={() => select(2, topics.indexOf(group), true)}>
                  Explore {group.name.toLowerCase()} research →
                </button>
              ))}
              {!items.length && <p>No matching programs in this tracker. Try a different name or browse by condition.</p>}
              <button className={link} onClick={() => select(0, 0, true)}>Clear search</button>
            </div>
          ) : (
            <>
              <p>{views[view].intro}</p>
              <div role="group" aria-label="Filter results" className={styles.controls + " gap-2 " + [
                "flex flex-wrap", "grid grid-cols-3 md:grid-cols-6", "grid grid-cols-2 md:grid-cols-3",
              ][view]}>
                {filters[view].map((label, index) => (
                  <button key={label} aria-pressed={selected === index} onClick={() => select(view, index)}
                    className={button + " px-2 py-3 sm:px-4"}>
                    {view === 1 && <span className="block text-2xl">{results(1, index).length}</span>}
                    {label}
                  </button>
                ))}
              </div>
              {view === 1 && <p className="rounded-xl bg-note p-4">{stageNotes[selected]}</p>}
              {view === 2 && (
                <div className="rounded-xl bg-note p-4">
                  <p>{items.length ? "These entries match selected uses. Check the study status and exact indication."
                    : "This tracker has no matching entry. Research elsewhere may still be underway."}</p>
                  <Link className={link} href={topic.guide}>Related guide for {topic.name.toLowerCase()}</Link>

                  {comparison && (
                    <div key={comparison.slug} className="mt-4 space-y-2">
                      <h3 className="text-2xl font-bold">What did the studies measure?</h3>
                      <p>{comparison.context}</p>
                      {comparison.studies.map(study => (
                        <details key={study.id} className="rounded-xl bg-surface px-4">
                          <summary className="cursor-pointer py-3 font-semibold">{studyTitle(study)} · Phase {study.phase} · {study.status}</summary>
                          <p>{study.question}</p>
                          <a className={link} rel="noreferrer" href={studySource(study).url}>{studySource(study).title}</a>
                        </details>
                      ))}
                      <Link className={link} href={comparison.path}>Compare study dates and outcomes →</Link>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong role="status">{items.length} {items.length === 1 ? "record" : "records"}{!search && " · " + filters[view][selected]}</strong>
            {!!items.length && (
              <button className={styles.controls + " " + link} onClick={() => setExpanded(allOpen ? [] : items.map(item => item.name))}>
                {allOpen ? "Collapse all sources" : "Expand all sources"}
              </button>
            )}
          </div>
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div className={"grid min-w-0 gap-4 " + (!search && view === 1 ? "border-l-2 border-brand pl-4" : "")}>
              {items.map((item, index) => {
                const event = digest.find(entry => entry.name === item.name);
                const news = !search && view === 0 && event;
                const separateUse = news && news.investigationalUse;
                const sources = [item.source, item.registry, item.access?.source];
                const isOpen = expanded.includes(item.name);
                return (
                  <article key={item.name} className="min-w-0 rounded-2xl border border-line bg-surface p-5">
                    {news && index === 0 && (
                      <Image unoptimized src="/clinical/research.webp" alt="" width={760} height={504}
                        className="-mx-5 -mt-5 mb-5 h-40 w-[calc(100%+2.5rem)] max-w-none rounded-t-2xl object-cover" />
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
                      {news ? <span>{news.category} · <time dateTime={news.date}>{date.format(new Date(news.date))}</time></span>
                        : <span>Checked <time dateTime={item.updated}>{item.updated}</time></span>}
                      <span className="rounded-xl bg-note px-3 py-2 text-brand-strong">
                        {separateUse ? "Investigational use" : item.phase === "Approved" ? "Approved for the listed use"
                          : item.phase === "Phase 1" && item.studyStatus ? item.studyStatus
                          : [item.phase, item.studyStatus].filter(Boolean).join(" · ")}
                      </span>
                    </div>
                    <h3 className="my-3 text-2xl font-bold text-ink">{news ? news.headline : item.name}</h3>
                    <p className="text-muted">{news && item.name + " · "}{separateUse || item.indication}</p>
                    <p className="my-3">{limits[item.name]}</p>
                    <ResearchProfileLink name={item.name} />
                    {search && !match && researchTopics.filter(page => page.studies.some(study => study.name === item.name)).map(page => (
                      <Link key={page.path} href={page.path} className={link}>Compare trials for {page.topic.name.toLowerCase()} →</Link>
                    ))}
                    <details open={isOpen} className="border-t border-line">
                      <summary className="cursor-pointer py-3 font-semibold text-brand-strong underline"
                        onClick={e => {
                          e.preventDefault();
                          setExpanded(old => isOpen ? old.filter(name => name !== item.name) : [...old, item.name]);
                        }}>Study details and sources</summary>
                      <p>{item.sponsor} · {item.modality}</p>
                      <p className="text-sm">Tracker check · {item.updated}</p>
                      <ul>{sources.map(source => source && (
                        <li key={source.url}><a href={source.url} rel="noreferrer" className={link}>{source.label}</a></li>
                      ))}</ul>
                      <div className={styles.controls + " mt-3 flex flex-wrap gap-2"}>
                        {views.map(({ name }, next) => {
                          if ((!search && view === next) || separateUse) return null;
                          const filter = filters[next].findIndex((_, i) => (i > 0 || next === 2) &&
                            results(next, i).includes(item));
                          return filter < 0 ? null : (
                            <button key={name} className={button + " px-3 py-2 text-sm"} onClick={() => select(next, filter, true)}>
                              {name} · {filters[next][filter]}
                            </button>
                          );
                        })}
                      </div>
                    </details>
                  </article>
                );
              })}
            </div>
            <aside className="space-y-5">
              {!search && view === 0 && (
                <>
                  <StageChart choose={index => select(1, index, true)} />
                  <div className={styles.controls + " rounded-2xl border border-line bg-surface p-5"}>
                    <h3 className="mb-3 text-2xl font-bold text-ink">Start with your condition</h3>
                    {topics.map(({ name }, index) => (
                      <button key={name} className="flex min-h-12 w-full items-center justify-between border-t border-line font-semibold text-brand-strong hover:underline"
                        onClick={() => select(2, index, true)}>{name}<span aria-hidden>→</span></button>
                    ))}
                  </div>
                </>
              )}
              <div className="rounded-2xl bg-[#f9e9d1] p-5 dark:bg-note">
                <h3 className="text-2xl font-bold text-ink">What does this mean for me?</h3>
                <p className="my-3">A trial result or FDA filing doesn’t establish approval. Approval applies to a specific use. Availability and coverage can vary.</p>
                <Link className={link} href="/future-of-pain-medicine#stages">How drug trials work</Link>
                <Link className={link} href="/future-of-pain-medicine/pipeline#method">How the tracker is maintained</Link>
                <details>
                  <summary className="cursor-pointer py-3 font-semibold">About the dates</summary>
                  Digest dates refer to announcements. “Checked” shows when the tracker checked a record. Follow the sources for later updates.
                </details>
              </div>
            </aside>
          </div>
          <button className={styles.controls + " " + link} onClick={() => {
            controls.current?.querySelector<HTMLButtonElement>(search ? 'button' : '[aria-pressed="true"]')?.focus();
            controls.current?.scrollIntoView();
          }}>Back to research views ↑</button>
        </section>
      </div>
    </>
  );
}
