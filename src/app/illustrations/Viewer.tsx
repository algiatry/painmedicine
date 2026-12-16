import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories, guidePath, type Illustration } from "@/lib/illustrations";

const button = "min-h-11 rounded-full border border-edge px-3 py-2 font-semibold hover:underline aria-pressed:bg-teal-700 aria-pressed:text-white disabled:opacity-50";
const link = "inline-block py-2 font-semibold text-brand-strong underline underline-offset-4";

export default function Viewer({ list, index, saved, toggle, close }: {
  list: Illustration[];
  index: number;
  saved: string[];
  toggle: (title: string) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [position, setPosition] = useState(index);
  const [zoom, setZoom] = useState(false);
  const item = list[position];
  const kept = saved.includes(item.title);
  const href = guidePath(item);

  useEffect(() => { dialog.current?.showModal(); }, []);
  function step(delta: number) {
    setPosition(position + delta);
    setZoom(false);
    heading.current?.focus({ preventScroll: true });
    dialog.current!.scrollTop = 0;
  }

  return (
    <dialog ref={dialog} aria-labelledby="figure-title" onClose={close}
      className="m-auto max-h-[92dvh] w-[96vw] max-w-4xl overscroll-contain rounded-2xl bg-surface wrap-anywhere text-body backdrop:bg-slate-950/70">
      <div className="sticky top-0 flex flex-wrap justify-between gap-1 border-b border-line bg-surface p-2 text-base sm:p-4">
        <button className={button} aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? "Fit figure" : "Enlarge"}</button>
        <button className={button} aria-pressed={kept} onClick={() => toggle(item.title)}>{kept ? "Saved ✓" : "Save +"}</button>
        <button className={button} onClick={() => dialog.current?.close()}>Close ×</button>
      </div>
      <div className="space-y-4 p-4 sm:p-6">
        <p className="text-sm font-semibold text-brand-strong">{categories[item.hub]} · {position + 1} / {list.length} · {item.review}</p>
        <h2 id="figure-title" tabIndex={-1} ref={heading} aria-live="polite" className="text-3xl font-semibold text-ink">{item.title}</h2>
        <figure key={item.title}>
          <div role="region" aria-label="Illustration" tabIndex={0} className="max-h-[55dvh] overflow-auto rounded-xl border border-line bg-plate p-3">
            <Image unoptimized src={item.image} width={960} height={480} alt={item.description}
              className={zoom ? "h-auto w-[80rem] max-w-none" : "h-auto max-h-[42dvh] w-full object-contain"} />
          </div>
          <figcaption className="mt-4 space-y-2">
            {item.legend && <p>{item.legend}</p>}
            <p>{item.caption}</p>
            {item.sources.map((source) => (
              <div key={source.href}><a href={source.href} className={link}>{source.label}</a></div>
            ))}
          </figcaption>
        </figure>
        <details key={position} className="rounded-xl bg-note px-4 text-note-ink">
          <summary className="cursor-pointer py-3 font-semibold">Read illustration as text</summary>
          <p className="pb-4">{item.description}</p>
        </details>
        <div className="flex flex-wrap justify-between gap-3">
          <Link prefetch={false} href={href} className={link}>{item.guide} →</Link>
          <Link prefetch={false} href={href + "#refs-heading"} className={link}>Sources</Link>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <button className={button} disabled={!position} onClick={() => step(-1)}>← Previous</button>
          <button className={button} disabled={position === list.length - 1} onClick={() => step(1)}>Next →</button>
        </div>
      </div>
    </dialog>
  );
}
