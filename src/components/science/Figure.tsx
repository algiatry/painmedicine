import DiagramFrame from "./DiagramFrame";
import type { CSSProperties, ReactNode } from "react";
import AnimateOnView from "./AnimateOnView";

export type FigureSource = { label: string; href: string };

export function FigureSourceLink({ source }: { source: FigureSource }) {
  return (
    <span className="mt-1 block">
      <a href={source.href} rel="noreferrer" className="font-medium text-brand-strong underline underline-offset-2">
        {source.label}
      </a>
    </span>
  );
}

/**
 * Shared wrapper for the original SVG figures used across the
 * Understanding Pain explainers. Keeps the frame, scroll behavior, and
 * caption styling consistent, and keeps wide diagrams from forcing the
 * page body to scroll horizontally.
 */
export function Figure({
  caption,
  figureTitle,
  children,
  animate = false,
  label,
  scrollLabel,
  source,
  sources = [],
}: {
  caption: string;
  figureTitle?: string;
  children: ReactNode;
  /** Play this figure's choreography (fig-* classes) when scrolled into view. */
  animate?: boolean;
  /** Optional short lead, set in teal before the caption (e.g. "Figure 1"). */
  label?: string;
  /** Label a wide figure that requires keyboard scrolling. */
  scrollLabel?: string;
  source?: FigureSource;
  sources?: readonly FigureSource[];
}) {
  return (
    <figure data-figure-title={figureTitle} className="my-8 lg:-mx-12">
      <DiagramFrame className="figure-plate overflow-x-auto rounded-xl border p-4 sm:p-6" scrollLabel={scrollLabel}>
        {animate ? <AnimateOnView>{children}</AnimateOnView> : children}
      </DiagramFrame>
      <figcaption className="mt-3 flex gap-2.5 text-sm leading-relaxed text-subtle">
        <span
          aria-hidden="true"
          className="mt-[0.4em] h-3 w-0.5 shrink-0 rounded-full bg-brand/70"
        />
        <span>
          {label ? (
            <span className="font-semibold text-brand">
              {label}.{" "}
            </span>
          ) : null}
          {caption}
          {source && <FigureSourceLink source={source} />}
          {sources.map((item) => <FigureSourceLink key={item.href} source={item} />)}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Inline style for a choreographed element: stagger delay in seconds and,
 * for `.fig-draw` strokes, a dash length safely >= the true path length.
 */
export function anim(delay: number, len?: number): CSSProperties {
  return {
    "--fd": `${delay}s`,
    // px units required: stroke-dashoffset rejects unitless custom-property
    // values (computes to 0), even though stroke-dasharray accepts them.
    ...(len !== undefined ? { "--len": `${len}px` } : {}),
  } as CSSProperties;
}

/** Section heading shared by the explainer bodies. */
export function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="mt-9 scroll-mt-24 text-balance text-2xl font-bold leading-tight tracking-tight text-ink sm:mt-12 sm:text-[1.75rem]"
    >
      {children}
    </h2>
  );
}

/** Body paragraph shared by the explainer bodies. */
export function P({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-body">{children}</p>;
}

/**
 * "Key takeaways" summary box — the three or four things a reader should leave
 * with. Placed at the top of an article (under the lead) it gives skimmers an
 * anchor and sets expectations before the long read.
 */
export function KeyTakeaways({ items }: { items: ReactNode[] }) {
  return (
    <aside
      aria-label="Key takeaways"
      className="my-9 rounded-2xl border border-note-line bg-note px-5 py-5 sm:px-7 sm:py-6"
    >
      <p className="font-serif text-[1.25em] font-semibold leading-tight tracking-tight text-note-ink">
        Key takeaways
      </p>
      <ul className="mt-4 divide-y divide-note-line">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 py-3 leading-relaxed text-body first:pt-0 last:pb-0">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="mt-[.25em] size-[1.1em] shrink-0 text-brand"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m7.5 12 3 3 6-6" />
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/**
 * Pull-quote — a single sentence lifted out of the flow to give the eye a
 * resting point and carry the page's one load-bearing idea. The teal rule and
 * larger type echo the brand without shouting.
 */
export function PullQuote({ children }: { children: ReactNode }) {
  return (
    <figure className="my-10">
      <blockquote className="border-l-4 border-brand pl-5 text-xl font-medium leading-snug text-ink sm:pl-6 sm:text-2xl">
        {children}
      </blockquote>
    </figure>
  );
}

const CALLOUT_TONES = {
  note: {
    wrap: "border-brand/20 bg-note",
    label: "text-brand-strong",
  },
  caution: {
    wrap: "border-caution-line bg-caution",
    label: "text-caution-ink",
  },
} as const;

/**
 * Inline callout for an aside the reader shouldn't miss — a "note" (teal, the
 * system) or a "caution" (amber, the signal), matching the site-wide figure
 * legend. Keeps emphasis consistent instead of ad-hoc bold runs.
 */
export function Callout({
  title,
  tone = "note",
  children,
}: {
  title?: string;
  tone?: keyof typeof CALLOUT_TONES;
  children: ReactNode;
}) {
  const t = CALLOUT_TONES[tone];
  return (
    <aside
      className={`my-7 rounded-xl border px-5 py-4 text-body ${t.wrap}`}
    >
      {title && (
        <p className={`text-sm font-semibold ${t.label}`}>{title}</p>
      )}
      <div className={title ? "mt-1.5" : undefined}>{children}</div>
    </aside>
  );
}
