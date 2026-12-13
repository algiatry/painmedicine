"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { paths } from "@/lib/readingPaths";
import { TREATMENT_COMPARISON } from "@/lib/site";
import { VISIT_QUESTIONS } from "@/lib/visit-questions";
import styles from "./toolkit.module.css";

const tools = [
  ["Reading paths", "pipeline"],
  ["Compare options", "neuromodulation"],
  ["Plan a visit", "biologics-and-gene-therapy"],
  ["Pain journal", "mind-and-brain"],
  ["Saved guides", "precision-pain-medicine"],
] as const;
type Tool = typeof tools[number][0];
type Guide = { title: string; blurb: string; href: string };
type Entry = { pain: string; activity: string; time: string; id: number };
const readings: readonly { id: string; goal: string; steps: readonly { href: string; label: string }[] }[] = paths.filter(path => ["understand", "daily-life"].includes(path.id));
const button = "min-h-11 rounded-full border border-brand px-4 py-2 font-semibold text-brand-strong hover:underline disabled:opacity-60";
const link = "inline-flex min-h-11 items-center text-brand-strong underline underline-offset-4";
const title = "mb-4 text-3xl font-bold text-ink";
const field = "mt-2 block w-full rounded-xl border border-edge bg-surface p-3 text-ink";

function GuideLink({ href, label }: { href: string; label: string }) {
  return <a className={link} href={href} target="_blank" rel="noopener noreferrer">{label}<span className="sr-only"> (opens in a new tab)</span></a>;
}

function toggle(items: string[], value: string) {
  return items.includes(value) ? items.filter(item => item !== value) : [...items, value];
}

export default function Toolkit({ options }: { options: Guide[] }) {
  const [active, setActive] = useState<Tool>("Reading paths");
  const [saved, setSaved] = useState<string[]>([]);
  const [questions, setQuestions] = useState<string[]>([]);
  const [pair, setPair] = useState([0, 1]);
  const [pain, setPain] = useState("");
  const [activity, setActivity] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const nextId = useRef(0);
  const panel = useRef<HTMLElement>(null);
  const nav = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  function openTool(tool: Tool) {
    setActive(tool);
    requestAnimationFrame(() => {
      panel.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "start" });
    });
  }

  function clearSession() {
    dialog.current?.close();
    setSaved([]);
    setQuestions([]);
    setPair([0, 1]);
    setPain("");
    setActivity("");
    setEntries([]);
    openTool("Reading paths");
  }

  function addEntry() {
    const entry = { pain, activity, time: new Date().toLocaleString(), id: nextId.current++ };
    setEntries(previous => [entry, ...previous]);
    setPain("");
    setActivity("");
  }

  function readingRow({ href, label }: { href: string; label: string }) {
    return (
      <div key={href} className="flex flex-wrap items-center justify-between gap-2 border-t border-line py-3">
        <GuideLink href={href} label={label} />
        <button className={styles.interactive + " " + button} onClick={() => setSaved(toggle(saved, href))}>
          {saved.includes(href) ? "Remove" : "Save"}<span className="sr-only"> {label}</span>
        </button>
      </div>
    );
  }

  const counts = [
    ["Saved guides", saved.length], ["Plan a visit", questions.length], ["Pain journal", entries.length],
  ] as const;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div ref={nav} role="group" aria-label="Toolkit" className={styles.interactive + " mb-6 grid scroll-mt-28 grid-cols-2 gap-3 md:grid-cols-5"}>
        {tools.map(([name, art]) => (
          <button key={name} aria-pressed={active === name} onClick={() => openTool(name)}
            className="overflow-hidden rounded-xl border border-edge bg-surface pb-3 font-semibold text-ink hover:underline aria-pressed:bg-teal-800 aria-pressed:text-white aria-pressed:underline max-md:last:col-span-2">
            <Image src={`/research/${art}.svg`} alt="" width={360} height={112} className="mb-3 h-14 w-full object-cover md:h-20" />
            {name}{name === "Saved guides" && ` (${saved.length})`}
          </button>
        ))}
      </div>
      <noscript>
        <p>Enable JavaScript for interactive tools. You can also use these guides directly.</p>
        <GuideLink {...TREATMENT_COMPARISON} /> · <GuideLink href="/visit-checklist" label="Visit checklist" />
      </noscript>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_18rem] print:block">
        <section ref={panel} aria-label={active} tabIndex={-1}
          className={"min-w-0 scroll-mt-28 rounded-2xl border border-line bg-surface p-5 sm:p-8 " + (active === "Pain journal" ? styles.private : "")}>
          <p className="mb-3 text-sm font-bold tracking-widest text-brand-strong uppercase">{active}</p>
          {active === "Reading paths" && <>
            {readings.map(path => (
              <div key={path.id} className="mb-5">
                <h2 className={title}>{path.goal}</h2>
                {path.steps.map(readingRow)}
              </div>
            ))}
            <GuideLink href="/reading-paths" label="Explore all reading paths" />
          </>}
          {active === "Saved guides" && <>
            <h2 className={title}>Your reading list</h2>
            {!saved.length && <p>Save a guide from Reading paths to see it here.</p>}
            {readings.flatMap(path => [...path.steps]).filter(step => saved.includes(step.href)).map(readingRow)}
            <button className={button} onClick={() => openTool("Reading paths")}>Browse reading paths</button>
          </>}
          {active === "Compare options" && <>
            <h2 className={title}>Explore two guides</h2>
            <p>See what each guide covers. For benefits and risks, open the full comparison.</p>
            <div className="my-4 grid gap-4 sm:grid-cols-2">
              {pair.map((index, side) => (
                <div key={side} className="min-w-0 rounded-xl bg-note p-4 even:bg-[#fff1db] dark:even:bg-surface">
                  <label>Guide {side + 1}
                    <select className={field} value={index} onChange={event => setPair(pair.map((value, i) => i === side ? Number(event.target.value) : value))}>
                      {options.map((guide, i) => <option key={guide.href} value={i} disabled={pair[1-side] === i}>{guide.title}</option>)}
                    </select>
                  </label>
                  <h3 className="my-3 text-xl font-bold">{options[index].title}</h3>
                  <p>{options[index].blurb}</p>
                  <GuideLink href={options[index].href} label="Read guide" />
                </div>
              ))}
            </div>
            <GuideLink {...TREATMENT_COMPARISON} />
          </>}
          {active === "Plan a visit" && <div className={styles.planner}>
            <h2 className={title}>Questions for my visit</h2>
            {VISIT_QUESTIONS.map(question => (
              <label className="flex cursor-pointer gap-3 border-t border-line py-4 has-checked:bg-note" key={question}>
                <input className="mt-1 size-5 shrink-0 accent-teal-800" type="checkbox" autoComplete="off"
                  checked={questions.includes(question)} onChange={() => setQuestions(toggle(questions, question))} />
                {question}
              </label>
            ))}
            <div className="no-print space-y-3">
              <p role="status">{questions.length} of {VISIT_QUESTIONS.length} questions selected</p>
              <button className={button} disabled={!questions.length} onClick={() => window.print()}>Print selected questions</button>
              <div><GuideLink href="/visit-checklist" label="Full visit checklist" /></div>
            </div>
          </div>}
          {active === "Pain journal" && <div className="space-y-4">
            <h2 className={title}>How was today?</h2>
            <p>Keep identifying details out of your notes. Entries and drafts stay in memory on this page. Reloading clears them.</p>
            <label className="block">What did you notice about your pain?
              <textarea className={field} rows={3} maxLength={500} autoComplete="off" spellCheck={false} autoCorrect="off" value={pain} onChange={event => setPain(event.target.value)} />
            </label>
            <label className="block">What felt easier or harder to do?
              <textarea className={field} rows={3} maxLength={500} autoComplete="off" spellCheck={false} autoCorrect="off" value={activity} onChange={event => setActivity(event.target.value)} />
            </label>
            <button className={button} disabled={!pain.trim() && !activity.trim()} onClick={addEntry}>Add entry</button>
            <p role="status">{entries.length} {entries.length === 1 ? "entry" : "entries"}</p>
            {entries.map(entry => (
              <div key={entry.id} className="space-y-2 border-t border-line pt-4 whitespace-pre-wrap">
                <strong>{entry.time}</strong>
                {entry.pain && <p>{entry.pain}</p>}
                {entry.activity && <p>{entry.activity}</p>}
                <button className={button} onClick={() => setEntries(entries.filter(item => item.id !== entry.id))}>Delete<span className="sr-only"> entry from {entry.time}</span></button>
              </div>
            ))}
          </div>}
          <button className={styles.interactive + " mt-5 block min-h-11 underline"} onClick={() => {
            nav.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
            nav.current?.scrollIntoView();
          }}>↑ Back to tools</button>
        </section>
        <aside className={styles.interactive + " rounded-2xl bg-[#e2f0e8] p-5 dark:bg-note"}>
          <h2 className={title}>This session</h2>
          {counts.map(([name, count]) => (
            <button key={name} className="flex w-full items-center justify-between gap-2 border-b border-edge py-4 text-left hover:underline" onClick={() => openTool(name)}>
              {name === "Plan a visit" ? "Visit questions" : name === "Pain journal" ? "Journal entries" : name}
              <strong className="rounded-full bg-surface px-3">{count}</strong>
            </button>
          ))}
          <p className="mt-5 text-sm">Selections and notes stay on this page. Reloading clears them. Guides open in a new tab.</p>
          <button className="mt-3 min-h-11 underline" onClick={() => dialog.current?.showModal()}>Clear this session</button>
        </aside>
      </div>
      <dialog ref={dialog} aria-labelledby="clear-title" className="no-print m-auto max-w-sm rounded-xl bg-surface p-6 text-ink backdrop:bg-black/50">
        <h2 className={title} id="clear-title">Clear this session?</h2>
        <p>This removes saved guides, question selections, journal entries and drafts.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className={button} onClick={() => dialog.current?.close()}>Cancel</button>
          <button className={button} onClick={clearSession}>Clear everything</button>
        </div>
      </dialog>
    </div>
  );
}
