"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { digest, filters, limits, results, stageNotes, topics, views } from "@/lib/observatory";
import styles from "./explorer.module.css";

const button = "min-h-11 rounded-xl border border-edge bg-surface font-semibold text-brand-strong hover:border-brand hover:underline aria-pressed:bg-teal-800 aria-pressed:text-white forced-colors:aria-pressed:outline";
const link = "inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4";
const date = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export default function Explorer() {
  const [view, setView] = useState(0);
  const [choices, setChoices] = useState([0, 0, 0]);
  const [expanded, setExpanded] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const selected = choices[view];
  const items = results(view, selected);
  const topic = topics[selected];
  const allOpen = items.every(item => expanded.includes(item.name));

  function select(next: number, filter = choices[next], jump = false) {
    setView(next);
    setChoices(previous => previous.map((old, index) => index === next ? filter : old));
    setExpanded([]);
    if (jump) requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView();
    });
  }

  return (
    <>
      <div ref={controls} role="group" aria-label="Research views"
        className={styles.controls + " grid scroll-mt-28 grid-cols-3 gap-2 sm:gap-4"}>
        {views.map(({ name, art }, index) => (
          <button key={name} aria-pressed={view === index} onClick={() => select(index)}
            className={button + " overflow-hidden text-sm sm:text-lg lg:flex lg:items-center"}>
            <Image src={`/research/${art}.svg`} alt="" width={360} height={112}
              className="h-12 w-full object-cover sm:h-20 lg:w-1/3" />
            <span className="block p-2 sm:px-4">{name}</span>
          </button>
        ))}
      </div>
      <noscript>All digest entries are below. The full tracker lists all stages and conditions.</noscript>
      <section className="space-y-4">
        <h2 ref={heading} tabIndex={-1} className="scroll-mt-28 text-3xl font-bold text-ink">{views[view].title}</h2>
        <p>{views[view].intro}</p>
        <div role="group" aria-label="Filter results" className={styles.controls + " gap-2 " + [
          "flex flex-wrap", "grid grid-cols-3 md:grid-cols-6", "grid grid-cols-2 md:grid-cols-3",
        ][view]}>
          {filters[view].map((label, index) => (
            <button key={label} aria-pressed={selected === index} onClick={() => select(view, index)}
              className={button + (view === 2 ? " flex flex-wrap items-center gap-2 p-2 text-left" : " px-2 py-3 sm:px-4")}>
              {view === 1 && <span className="block text-2xl">{results(1, index).length}</span>}
              {view === 2 && <Image alt="" src={`/atlas/${topics[index].art}.svg`} width={60} height={60} className="size-10 rounded-md object-cover sm:size-14" />}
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
            {topic.name === "Migraine" && <Link className={link + " block sm:ml-5"} href="/treatments/cgrp-and-headache-treatments">Explore migraine treatments</Link>}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong role="status">{items.length} {items.length === 1 ? "record" : "records"} · {filters[view][selected]}</strong>
          {!!items.length && (
            <button className={styles.controls + " " + link} onClick={() => setExpanded(allOpen ? [] : items.map(item => item.name))}>
              {allOpen ? "Collapse all sources" : "Expand all sources"}
            </button>
          )}
        </div>
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className={"grid min-w-0 gap-4 " + (view === 1 ? "border-l-2 border-brand pl-4" : "")}>
            {items.map(item => {
              const event = digest.find(entry => entry.name === item.name);
              const news = view === 0 && event;
              const separateUse = news && news.investigationalUse;
              const sources = [item.source, item.registry, item.access?.source];
              const isOpen = expanded.includes(item.name);
              return (
                <article key={item.name} className="min-w-0 rounded-2xl border border-line bg-surface p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
                    {news ? <time dateTime={news.date}>{date.format(new Date(news.date))}</time>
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
                        if (view === next || separateUse) return null;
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
          <aside className="rounded-2xl bg-[#f9e9d1] p-5 dark:bg-note">
            <h3 className="text-2xl font-bold text-ink">What does this mean for me?</h3>
            <p className="my-3">A trial result or FDA filing doesn’t establish approval. Approval applies to a specific use. Availability and coverage can vary.</p>
            <Link className={link} href="/future-of-pain-medicine#stages">How drug trials work</Link>
            <Link className={link} href="/future-of-pain-medicine/pipeline#method">How the tracker is maintained</Link>
            <details>
              <summary className="cursor-pointer py-3 font-semibold">About the dates</summary>
              Digest dates refer to announcements. “Checked” shows when the tracker checked a record. Follow the sources for later updates.
            </details>
          </aside>
        </div>
        <button className={styles.controls + " " + link} onClick={() => {
          controls.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
          controls.current?.scrollIntoView();
        }}>Back to research views ↑</button>
      </section>
    </>
  );
}
