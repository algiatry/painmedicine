import CopyLink from "./CopyLink";
import { PlateControls } from "@/components/science/PlateControls";
import { NervePlate, plateFor, plates } from "@/components/science/NervePlate";
import { MigrainePlate, layers, migraineTitle, type Layer } from "@/components/science/MigrainePlate";
import { swipeStep } from "./gestures";
import styles from "./Viewer.module.css";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories, figurePath, guidePath, type Illustration } from "@/lib/illustrations";

const button =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg px-2 font-semibold hover:bg-note aria-pressed:bg-note disabled:opacity-40 sm:px-3";
const link = "inline-block py-2 font-semibold text-brand-strong underline underline-offset-4";

export default function Viewer({
  list,
  onFigurePage = false,
  index,
  saved,
  toggle,
  close,
}: {
  list: Illustration[];
  onFigurePage?: boolean;
  index: number;
  saved: string[];
  toggle: (title: string) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [details, setDetails] = useState(true);
  const [position, setPosition] = useState(index);
  const [zoom, setZoom] = useState(1);
  const [layer, select] = useState<Layer>("Overview");
  const [feature, highlight] = useState("Overview");
  const item = list[position];
  const migraine = item.title === migraineTitle;
  const kind = plateFor(item.title);
  const kept = saved.includes(item.title);
  const href = guidePath(item);

  useEffect(() => {
    dialog.current?.showModal();
    const sync = () => setExpanded(document.fullscreenElement === frame.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  function leaveFullscreen() {
    setExpanded(false);
    if (frame.current && document.fullscreenElement === frame.current) {
      void document.exitFullscreen().catch(() => setExpanded(!!document.fullscreenElement));
    }
  }

  function toggleFullscreen() {
    if (expanded) return leaveFullscreen();
    // Fullscreen targets the inner frame because native dialogs are ineligible.
    // Keep the edge-to-edge layout on devices that decline native fullscreen.
    setExpanded(true);
    if (document.fullscreenEnabled && !document.fullscreenElement) {
      void frame.current?.requestFullscreen?.().catch(() => {
        // The CSS layout remains usable when a browser rejects this request.
      });
    }
  }

  function resize(scale: number) {
    const box = viewport.current;
    if (!box) return;
    const x = (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth;
    const y = (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
    setZoom(scale);
    requestAnimationFrame(() => {
      if (box === viewport.current) {
        box.scrollTo(x * box.scrollWidth - box.clientWidth / 2, y * box.scrollHeight - box.clientHeight / 2);
      }
    });
  }

  function toggleDetails() {
    setDetails(!details);
    requestAnimationFrame(() => {
      const figure = panel.current;
      if (!figure) return;
      const caption = figure.querySelector("figcaption");
      // In the stacked phone layout, reveal the requested text immediately.
      figure.scrollTop = !details && caption && caption.offsetWidth === figure.clientWidth
        ? figure.scrollHeight - caption.offsetHeight : 0;
    });
  }

  function step(delta: number) {
    const next = position + delta;
    if (next < 0 || next >= list.length) return;
    setPosition(next);
    setZoom(1);
    select("Overview");
    highlight("Overview");
    // Retain focus on the navigation controls unless the focused content is replaced.
    if (panel.current?.contains(document.activeElement)) frame.current?.focus({ preventScroll: true });
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="figure-title"
      onCancel={event => {
        if (expanded) {
          event.preventDefault();
          leaveFullscreen();
        }
      }}
      onClose={close}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.target === viewport.current && zoom > 1) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          step(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
      className={`m-auto max-h-none overflow-hidden bg-surface text-body backdrop:bg-slate-950/75 ${expanded
        ? "h-dvh w-screen max-w-none"
        : "h-[96dvh] w-[96vw] max-w-7xl rounded-2xl lg:h-[92dvh]"}`}
    >
      <div ref={frame} tabIndex={-1}
        className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto] bg-surface text-ink wrap-anywhere outline-none">
        <header className="flex items-center gap-2 border-b border-line px-3 py-2 sm:px-5 lg:py-3">
          <div className="min-w-0 flex-1" aria-live="polite" aria-atomic="true">
            <p className="text-xs font-semibold tracking-wide text-brand-strong">
              {categories[item.hub]} <span aria-hidden="true"> · </span> {position + 1} of {list.length}
            </p>
            <h2 id="figure-title" key={item.title} className="mt-1 max-h-[23dvh] overflow-auto font-serif text-base leading-tight font-semibold min-[360px]:text-lg lg:text-2xl">
              {item.title}
            </h2>
          </div>
          <button className={button + " shrink-0"} aria-label={expanded ? "Exit full screen" : "Full screen"}
            title={expanded ? "Exit full screen" : "Full screen"} onClick={toggleFullscreen}>
            <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d={expanded ? "M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6" : "M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"} />
            </svg>
          </button>
          <button className={button + " shrink-0 border border-line"} aria-label="Close viewer"
            onClick={() => {
              leaveFullscreen();
              dialog.current?.close();
            }}>
            <span className="hidden sm:inline">Close</span><span aria-hidden="true" className="text-xl">×</span>
          </button>
        </header>

        <figure ref={panel} key={item.title}
          className={`grid min-h-0 overflow-auto overscroll-contain bg-plate ${details
            ? "max-md:content-start md:grid-cols-[minmax(0,1.65fr)_minmax(19rem,1fr)]"
            : ""}`}>
          <div className="flex min-w-0 flex-col bg-plate text-[#092e45]">
            <div className={`relative flex-1 ${details ? "min-h-[clamp(16rem,46dvh,30rem)] md:min-h-[clamp(10rem,calc(96dvh-8.5rem),16rem)]" : "min-h-[clamp(10rem,calc(96dvh-8.5rem),16rem)]"}`}>
              <div
                ref={viewport}
                role="region"
                aria-label={zoom === 1 ? "Illustration. Use left and right arrows to browse." : "Illustration. Use arrow keys to pan."}
                tabIndex={0}
                className={`${styles.viewport} focus-visible:-outline-offset-4`}
                style={{ touchAction: zoom === 1 ? "pan-y pinch-zoom" : "auto" }}
                onTouchStart={event => {
                  const t = event.touches[0];
                  swipe.current = zoom === 1 && event.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
                }}
                onTouchCancel={() => { swipe.current = null; }}
                onTouchEnd={event => {
                  const start = swipe.current;
                  swipe.current = null;
                  if (!start || event.touches.length) return;
                  const dx = event.changedTouches[0].clientX - start.x;
                  const dy = event.changedTouches[0].clientY - start.y;
                  const delta = swipeStep(dx, dy, zoom);
                  if (delta) step(delta);
                }}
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
              <div role="group" aria-label="Illustration zoom"
                className={`${styles.zoom} flex items-center rounded-full border border-slate-200 bg-white px-1 text-base text-slate-800 shadow-md`}>
                <button className={button + " text-xl hover:bg-slate-100"} aria-label="Zoom out"
                  disabled={zoom === 1} onClick={() => resize(zoom - 0.5)}>−</button>
                <button className={button + " w-16 text-sm tabular-nums hover:bg-slate-100"}
                  aria-label={`${zoom * 100}% — Reset zoom`} onClick={() => resize(1)}>
                  <span aria-live="polite">{zoom * 100}%</span>
                </button>
                <button className={button + " text-xl hover:bg-slate-100"} aria-label="Zoom in"
                  disabled={zoom === 3} onClick={() => resize(zoom + 0.5)}>+</button>
              </div>
            </div>
            {migraine && <PlateControls layers={layers} layer={layer} select={select} />}
            {kind && <PlateControls<string> layers={plates[kind].layers} layer={feature} select={highlight} />}
          </div>
          <figcaption id="figure-details" hidden={!details}
            className="min-w-0 space-y-3 border-line bg-surface p-5 text-body max-md:border-t md:overflow-y-auto md:border-l lg:p-7">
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
              {item.sources.filter(source => source.href !== href + "#refs-heading").map((source) => (
                <div key={source.href}>
                  <a className={link} href={source.href} rel="noreferrer">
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
              {!onFigurePage && (
                <Link prefetch={false} className={link} href={figurePath(item) + "#visit-handout"}>
                  Print or download
                </Link>
              )}
              <CopyLink key={item.title} path={figurePath(item)} />
              <button className={button + " border border-edge"} aria-pressed={kept} onClick={() => toggle(item.title)}>
                {kept ? "Saved ✓" : "Save"}
              </button>
            </div>
            <p className="text-sm text-muted">Saved figures clear when you leave this page.</p>
          </figcaption>
        </figure>
        <nav aria-label="Illustration navigation"
          className="flex items-center justify-between gap-1 border-t border-line bg-surface px-2 pt-1 pb-[max(.25rem,env(safe-area-inset-bottom))] text-sm sm:px-5 sm:pt-2 sm:text-base">
          <button className={button} disabled={!position} onClick={() => step(-1)}>
            <span aria-hidden="true">←</span> Previous
          </button>
          <button className={button + " border border-edge"} aria-controls="figure-details" aria-expanded={details}
            onClick={toggleDetails}>
            <span className="hidden sm:inline">{details ? "Hide" : "Show"}</span> Details
            <span aria-hidden="true">{details ? "−" : "+"}</span>
          </button>
          <button className={button} disabled={position === list.length - 1} onClick={() => step(1)}>
            Next <span aria-hidden="true">→</span>
          </button>
        </nav>
      </div>
    </dialog>
  );
}
