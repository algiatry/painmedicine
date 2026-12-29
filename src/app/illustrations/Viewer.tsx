import { PlateControls } from "@/components/science/PlateControls";
import { NervePlate, plateFor, plates } from "@/components/science/NervePlate";
import { MigrainePlate, layers, migraineTitle, type Layer } from "@/components/science/MigrainePlate";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories, guidePath, type Illustration } from "@/lib/illustrations";

const button =
  "min-h-11 rounded-md border border-edge px-3 py-2 font-semibold hover:underline aria-pressed:bg-teal-700 aria-pressed:text-white disabled:opacity-50";
const link = "inline-block py-2 font-semibold text-brand-strong underline underline-offset-4";

export default function Viewer({
  list,
  index,
  saved,
  toggle,
  close,
}: {
  list: Illustration[];
  index: number;
  saved: string[];
  toggle: (title: string) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [position, setPosition] = useState(index);
  const [zoom, setZoom] = useState(1);
  const [layer, select] = useState<Layer>("Overview");
  const viewport = useRef<HTMLDivElement>(null);
  const item = list[position];
  const migraine = item.title === migraineTitle;
  const kind = plateFor(item.title);
  const [feature, highlight] = useState("Overview");
  const kept = saved.includes(item.title);
  const href = guidePath(item);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  function resize(scale: number) {
    setZoom(scale);
    requestAnimationFrame(() => {
      const box = viewport.current;
      if (box) box.scrollTo((box.scrollWidth - box.clientWidth) / 2, (box.scrollHeight - box.clientHeight) / 2);
    });
  }
  function step(delta: number) {
    setPosition(position + delta);
    setZoom(1);
    select("Overview");
    highlight("Overview");
    heading.current?.focus({ preventScroll: true });
    dialog.current!.scrollTop = 0;
  }

  return (
    <dialog
      ref={dialog}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.target === viewport.current) return;
        if (event.key === "ArrowRight" && position < list.length - 1) step(1);
        if (event.key === "ArrowLeft" && position > 0) step(-1);
      }}
      aria-labelledby="figure-title"
      onClose={close}
      className="m-auto max-h-[92dvh] w-[96vw] max-w-6xl overscroll-contain rounded-2xl bg-surface wrap-anywhere text-body backdrop:bg-slate-950/70"
    >
      <div className="sticky top-0 z-10 flex flex-wrap justify-between gap-2 border-b border-line bg-surface p-2 text-base sm:p-4">
        <span className="self-center font-serif text-xl font-semibold text-ink">
          Illustration {position + 1} of {list.length}
        </span>
        <button className={button} onClick={() => dialog.current?.close()}>
          Close ×
        </button>
      </div>
      <figure key={item.title} className="grid md:grid-cols-[1.4fr_1fr]">
        <div className="flex min-w-0 flex-col justify-center bg-plate text-[#092e45]">
          <div
            ref={viewport}
            role="region"
            aria-label="Illustration. Use arrow keys to pan when enlarged."
            tabIndex={0}
            className="h-[36dvh] overflow-auto focus-visible:-outline-offset-4 md:h-[55dvh]"
          >
            {migraine || kind ? (
              <div className="p-2" style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
                {kind ? <NervePlate kind={kind} layer={feature} /> : <MigrainePlate layer={layer} />}
              </div>
            ) : (
              <Image
                unoptimized
                src={item.image}
                width={960}
                height={480}
                alt={item.description}
                className="max-w-none object-contain p-4"
                style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}
              />
            )}
          </div>
          {migraine && <PlateControls layers={layers} layer={layer} select={select} />}
          {kind && <PlateControls<string> layers={plates[kind].layers} layer={feature} select={highlight} />}
          <div className="flex justify-center gap-2 py-2">
            <button
              className={button}
              aria-label="Zoom out"
              disabled={zoom === 1}
              onClick={() => resize(zoom - 0.5)}
            >
              −
            </button>
            <button className={button} aria-label={`${zoom * 100}% — Reset zoom`} onClick={() => resize(1)}>
              <span aria-live="polite">{zoom * 100}%</span>
            </button>
            <button
              className={button}
              aria-label="Zoom in"
              disabled={zoom === 3}
              onClick={() => resize(zoom + 0.5)}
            >
              +
            </button>
          </div>
        </div>
        <figcaption className="space-y-3 p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">{categories[item.hub]}</p>
          <h2
            id="figure-title"
            tabIndex={-1}
            ref={heading}
            aria-live="polite"
            className="text-2xl font-semibold leading-tight text-ink sm:text-3xl"
          >
            {item.title}
          </h2>
          <p className="text-sm font-semibold text-muted">{item.review}</p>
          <p>{item.caption}</p>
          <details className="border-t border-line">
            <summary className="cursor-pointer py-3 font-semibold text-brand-strong">
              Read illustration as text
            </summary>
            <p>{item.description}</p>
            {item.legend && <p className="mt-2">{item.legend}</p>}
          </details>
          <details className="border-y border-line">
            <summary className="cursor-pointer py-3 font-semibold text-brand-strong">Sources</summary>
            <Link prefetch={false} href={href + "#refs-heading"} className={link}>
              Guide references
            </Link>
            {item.sources.map((source) => (
              <div key={source.href}>
                <a className={link} href={source.href}>
                  {source.label}
                </a>
              </div>
            ))}
          </details>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              prefetch={false}
              href={href}
              className="rounded-md bg-evergreen px-4 py-3 font-semibold text-white hover:underline"
            >
              Read guide →
            </Link>
            <button className={button} aria-pressed={kept} onClick={() => toggle(item.title)}>
              {kept ? "Saved ✓" : "Save"}
            </button>
          </div>
          <p className="text-sm text-muted">Saved figures clear when you leave this page.</p>
        </figcaption>
      </figure>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line p-3 text-base">
        <button className={button} disabled={!position} onClick={() => step(-1)}>
          ← Previous
        </button>
        <span className="hidden text-base text-muted sm:block">Use ← and → to browse</span>
        <button className={button} disabled={position === list.length - 1} onClick={() => step(1)}>
          Next →
        </button>
      </div>
    </dialog>
  );
}
