"use client";

import Link from "next/link";
import ClinicalIcon from "@/components/ClinicalIcon";
import { useRef, useState, type ReactNode } from "react";
import { situations, type Situation } from "@/lib/situations";
import styles from "./situation.module.css";

const wrap = "mx-auto max-w-6xl px-5 sm:px-6";
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-teal-800 px-5 py-2 font-semibold text-white hover:bg-teal-900";
const secondary = "inline-flex min-h-11 items-center gap-2 rounded-lg border border-edge bg-surface px-4 py-2 font-semibold text-brand-strong hover:border-brand";
const text = "min-h-11 font-semibold text-brand-strong underline underline-offset-4";
const heading = "text-3xl font-semibold tracking-tight text-ink";

function Arrow() {
  return <span aria-hidden="true" className="text-xl">→</span>;
}

function Icon({ item }: { item: Situation }) {
  return (
    <span className={styles.icon}>
      <ClinicalIcon name={item.id === "visit" ? "plan" : item.id} className="size-6" />
    </span>
  );
}

function Guides({ item }: { item: Situation }) {
  return (
    <section>
      <h2 className={heading}>{item.id === "care" ? "Where to find help" : "Guides to get started"}</h2>
      {item.guides.map(guide => (
        <Link prefetch={false} key={guide.href} href={guide.href}
          className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4 hover:border-brand">
          <span>
            <strong className="mb-1 block text-xl leading-tight text-brand-strong">{guide.title}</strong>
            {guide.summary}
          </span>
          <Arrow />
        </Link>
      ))}
    </section>
  );
}

export default function SituationPicker({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<Situation | null>(null);
  const [questions, setQuestions] = useState<string[]>([]);
  const [confirming, setConfirming] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const cards = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const review = () => {
    setConfirming(false);
    dialog.current?.showModal();
  };

  function changeConfirmation(value: boolean) {
    setConfirming(value);
    requestAnimationFrame(() => dialog.current?.querySelector("h2")?.focus());
  }

  function choose(item: Situation | null) {
    setActive(item);
    requestAnimationFrame(() => {
      if (item) {
        title.current?.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      } else if (active) {
        const card = cards.current?.querySelectorAll("summary")[situations.indexOf(active)];
        card?.focus();
        card?.scrollIntoView({ block: "center" });
      }
    });
  }

  function toggle(question: string) {
    setQuestions(list => list.includes(question) ? list.filter(q => q !== question) : [...list, question]);
  }

  const count = (
    <button onClick={review} className={secondary}>
      My questions ({questions.length})
    </button>
  );

  return (
    <article className="wrap-anywhere text-lg leading-snug text-body">
      <div className={questions.length ? styles.screen : undefined}>
        {!active && children}
        <div className="border-b border-line bg-caution text-caution-ink">
          <div className={wrap + " flex flex-wrap items-center justify-between gap-x-4 py-2 text-base md:py-1"}>
            <p>Medical emergency in the US? <a className={text} href="tel:911">Call 911</a>.</p>
            <Link prefetch={false} className={text + " inline-flex items-center"} href="/conditions#urgent-care">When to get urgent care</Link>
          </div>
        </div>
        <div className={wrap + " py-7 md:py-10"}>
          {active ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button className={text} onClick={() => choose(null)}>← All situations</button>
                {count}
              </div>
              <div className="my-4 flex items-center gap-3 font-semibold text-brand-strong">
                <Icon item={active} /> {active.label}
              </div>
              <h1 ref={title} tabIndex={-1} className="editorial-title">{active.title}</h1>
              <p className="mt-3 max-w-3xl text-xl">{active.intro}</p>
              {active.id === "care" && (
                <p className="mt-5 border-s-4 border-caution-ink bg-caution p-4 text-caution-ink">
                  <strong>In a medical emergency, call your local emergency number immediately.</strong>{" "}
                  In the US, <a className={text} href="tel:911">call 911</a>. Don’t delay care to use this checklist.
                </p>
              )}
              <div className="mt-8 grid items-start gap-7 md:grid-cols-[1.15fr_1fr]">
                <Guides item={active} />
                <section className="rounded-xl bg-note p-5 sm:p-6">
                  <h2 className={heading}>Questions to bring along</h2>
                  <p className="my-3">Pick any that fit. You can add more from other situations.</p>
                  {active.questions.map(question => (
                    <label key={question} className="flex cursor-pointer items-start gap-3 border-t border-edge py-4">
                      <input type="checkbox" autoComplete="off" className="mt-0.5 size-5 shrink-0 accent-teal-800"
                        checked={questions.includes(question)} onChange={() => toggle(question)} />
                      {question}
                    </label>
                  ))}
                  <button className={primary + " mt-2"} onClick={review}>Review my questions <Arrow /></button>
                  <p className="mt-3 text-base">Selections stay in page memory. Print before leaving. Reloading clears them.</p>
                </section>
              </div>
            </>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className={heading + " md:text-4xl"}>What’s on your mind today?</h2>
                {questions.length ? count : <p className="text-base text-muted">Choose a situation to see your next steps.</p>}
              </div>
              <div ref={cards} className={styles.grid}>
                {situations.map(item => (
                  <details key={item.id} className={styles.card}>
                    <summary onClick={event => {
                      event.preventDefault();
                      choose(item);
                    }}>
                      <Icon item={item} />
                      <strong>{item.title}</strong>
                      <Arrow />
                    </summary>
                    {/* Native disclosure keeps all destinations available before hydration and without JS. */}
                    <div className="space-y-4 p-4">
                      <p>{item.intro}</p>
                      <Guides item={item} />
                      <h2 className={heading}>Questions to bring along</h2>
                      <ul className="list-disc space-y-3 pl-5">{item.questions.map(q => <li key={q}>{q}</li>)}</ul>
                    </div>
                  </details>
                ))}
              </div>
            </>
          )}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-5 rounded-xl bg-note p-6">
            <div className="max-w-xl">
              <h2 className={heading}>{active ? "More ways to prepare" : "Looking for something else?"}</h2>
              <p className="mt-1">{active ? "The Pain Toolkit has a journal and visit notes. Your questions here stay separate."
                : "Browse by condition or find the words to describe your pain."}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {!active && <Link prefetch={false} href="/pain-relief-today" className={secondary}>Pain relief today <Arrow /></Link>}
              {!active && <Link prefetch={false} href="/conditions" className={secondary}>Conditions <Arrow /></Link>}
              <Link prefetch={false} href="/pain-toolkit" className={primary}>Pain Toolkit <Arrow /></Link>
            </div>
          </div>
          <p className="mt-4 text-base text-muted">This page offers educational guides and cannot diagnose pain. Your choices stay on this page.</p>
        </div>
      </div>
      <dialog ref={dialog} aria-labelledby="questions-title" className={styles.dialog}
        onClose={() => setConfirming(false)}>
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 tabIndex={-1} id="questions-title" className={heading}>{confirming ? "Clear all questions?" : "My questions"}</h2>
          <button aria-label="Close" className="size-11 shrink-0 text-3xl" onClick={() => dialog.current?.close()}>×</button>
        </div>
        {confirming ? (
          <>
            <p>This removes your selections from every situation.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className={secondary} onClick={() => changeConfirmation(false)}>Cancel</button>
              <button className={primary} onClick={() => {
                dialog.current?.close();
                setQuestions([]);
                if (!active) cards.current?.querySelector("summary")?.focus();
              }}>Clear questions</button>
            </div>
          </>
        ) : (
          <>
            {questions.length ? (
              <>
                <ol className="mb-4 list-decimal space-y-3 pl-6">{questions.map(q => <li key={q}>{q}</li>)}</ol>
                <p className="text-base">Printing may leave a copy on this device or a shared printer.</p>
              </>
            ) : <p>Choose questions from any situation to build your printable list.</p>}
            <div className="mt-5 flex flex-wrap gap-3">
              {!!questions.length && <button className={primary} onClick={() => {
                dialog.current?.close();
                window.print();
              }}>Print / Save PDF</button>}
              <button className={secondary} onClick={() => dialog.current?.close()}>Keep choosing</button>
              {!!questions.length && <button className={text} onClick={() => changeConfirmation(true)}>Clear all</button>}
            </div>
          </>
        )}
      </dialog>
      {!!questions.length && (
        <div className={styles.print}>
          <h2 className="text-3xl font-bold">Questions for my visit</h2>
          <ol className="mt-5 list-decimal pl-6">{questions.map(q => <li key={q}>{q}</li>)}</ol>
          <h3 className="text-2xl font-bold">Notes</h3>
        </div>
      )}
    </article>
  );
}
