import { useEffect, useRef } from "react";
import Link from "next/link";
import ClinicalIcon from "@/components/ClinicalIcon";
import UrgentNotice from "@/components/UrgentNotice";
import { SITE } from "@/lib/site";
import { choices, urgentHref } from "./choices";
import type { Preview } from "./previews";
import styles from "./today.module.css";

export type View =
  | { kind: "focus"; index: number }
  | { kind: "preview"; href: string }
  | { kind: "urgent" }
  | { kind: "list" };

type Open = (view: View) => void;

export function GuideLinks({ choice, open, simple = false }: {
  choice: typeof choices[number];
  open: Open;
  simple?: boolean;
}) {
  return choice.guides.map(({ href, title }) => (
    <div key={href} className={styles.row}>
      {href === urgentHref ? (
        <Link prefetch={false} href={href} aria-haspopup="dialog"
          onNavigate={event => { event.preventDefault(); open({ kind: "urgent" }); }}>
          {title} →
        </Link>
      ) : (
        <>
          <Link prefetch={false} href={href}>{title} →</Link>
          {!simple && (
            <button onClick={() => open({ kind: "preview", href })} aria-haspopup="dialog"
              aria-label={"Preview " + title}>
              <ClinicalIcon name="book" /> Preview
            </button>
          )}
        </>
      )}
    </div>
  ));
}

export function ReadingDialog({ view, open, close, saved, setSaved, previews }: {
  view: View;
  open: Open;
  close: () => void;
  saved: string[];
  setSaved: (next: string[]) => void;
  previews: Record<string, Preview>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const focus = view.kind === "focus" ? choices[view.index] : null;
  const preview = view.kind === "preview" ? previews[view.href] : null;
  const title = focus?.title ?? preview?.title ?? (view.kind === "list" ? "My reading list" : "When to get urgent care");

  useEffect(() => {
    const element = dialog.current!;
    if (!element.open) element.showModal();
    element.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [view]);

  function remove(href?: string) {
    setSaved(href ? saved.filter(item => item !== href) : []);
    heading.current?.focus();
  }

  return (
    <dialog className={styles.dialog} ref={dialog} onClose={close} aria-labelledby="reading-title"
      data-list={view.kind === "list" && saved.length > 0}>
      <div className={styles.dialogHead}>
        <h2 id="reading-title" ref={heading} tabIndex={-1}>{title}</h2>
        <button onClick={() => dialog.current?.close()}>Close ×</button>
      </div>
      {view.kind === "urgent" && (
        <>
          <p>Medical emergency in the US? <a href="tel:911">Call 911</a>.</p>
          <UrgentNotice />
          <p>This page cannot assess symptoms.</p>
          <Link href={urgentHref} prefetch={false}>Read the urgent care guide →</Link>
        </>
      )}
      {focus && (
        <>
          <p>{focus.intro}</p>
          <GuideLinks choice={focus} open={open} />
        </>
      )}
      {view.kind === "preview" && preview && (
        <>
          <p>{preview.summary}</p>
          {preview.review && <p className={styles.review}>{preview.review}</p>}
          {preview.questions.length > 0 && (
            <section>
              <h3>Questions in this guide</h3>
              {preview.questions.map((question, i) => (
                <div className={styles.row} key={question}>
                  <Link href={view.href + "#guide-question-" + (i + 1)} prefetch={false}>{question} →</Link>
                </div>
              ))}
            </section>
          )}
          <div className={styles.actions}>
            <Link className={styles.primary} href={view.href} prefetch={false}>Open guide →</Link>
            <button onClick={() => saved.includes(view.href)
              ? setSaved(saved.filter(item => item !== view.href))
              : setSaved([...saved, view.href])}>
              {saved.includes(view.href) ? "Remove from my list" : "Add to my list"}
            </button>
            <button onClick={() => open({ kind: "list" })}>My list ({saved.length})</button>
          </div>
          <p>Reloading clears your list.</p>
        </>
      )}
      {view.kind === "list" && (saved.length === 0 ? (
        <p>Choose Preview beside a guide to add it to your list. Reloading clears the list.</p>
      ) : (
        <>
          <ol>
            {saved.map(href => (
              <li key={href} className={styles.row}>
                <Link href={href} prefetch={false}>{previews[href].title}</Link>
                <span className={styles.address}>{SITE.url}{href}</span>
                <button aria-label={"Remove " + previews[href].title} onClick={() => remove(href)}>Remove</button>
              </li>
            ))}
          </ol>
          <div className={styles.actions}>
            <button className={styles.primary} onClick={() => window.print()}>Print list</button>
            <button onClick={() => remove()}>Clear list</button>
          </div>
          <p>Reloading clears your list. Print only on a trusted device.</p>
        </>
      ))}
    </dialog>
  );
}
