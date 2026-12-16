"use client";

import { track } from "@vercel/analytics";
import { useEffect, useState } from "react";

type Heading = { id: string; text: string };

/**
 * Auto-generated "On this page" table of contents. Scans the article's
 * in-page <h2 id> headings (the H2 helper in science/Figure already emits an
 * id + scroll-mt), so every article gets a TOC with no per-article wiring.
 *
 * Rendered in two places, each gated by CSS:
 *   - variant="rail"   → the sticky desktop side rail (hidden below lg)
 *   - variant="inline" → a section selector in the reading toolbar
 *
 * The active section is tracked with an animation frame and highlighted
 * in the rail. With no JS (or before hydration) nothing renders, and the
 * article is fully readable on its own — this is pure enhancement.
 */
export default function ArticleToc({
  variant = "rail",
  engagementArticle,
  onJump,
}: {
  variant?: "rail" | "inline";
  onJump?: () => void;
  engagementArticle?: "interventional-procedures" | "pipeline";
}) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    let frame = 0;
    let nodes: HTMLElement[] = [];
    const update = () => {
      frame = 0;
      if (!desktop.matches) return;
      const threshold = parseFloat(getComputedStyle(nodes[0]).scrollMarginTop) + 8;
      const current = nodes.findLast((node) => node.getBoundingClientRect().top <= threshold);
      setActiveId((current ?? nodes[0]).id);
    };
    const schedule = () => {
      if (desktop.matches && !frame) frame = requestAnimationFrame(update);
    };

    // Scan after a frame so the server-rendered article body is laid out, and
    // so the first setState lands outside the synchronous effect body.
    const raf = requestAnimationFrame(() => {
      const root = document.querySelector("[data-toc-root]");
      if (!root) return;
      nodes = Array.from(root.querySelectorAll<HTMLElement>("h2[id]"));
      setHeadings(
        nodes.map((n) => {
          // Drop decorations (e.g. a count badge) marked data-toc-skip.
          const clone = n.cloneNode(true) as HTMLElement;
          clone.querySelectorAll("[data-toc-skip]").forEach((e) => e.remove());
          return { id: n.id, text: n.dataset.tocLabel ?? (clone.textContent ?? "").trim() };
        }),
      );
      if (nodes.length === 0) return;

      if (variant !== "rail") return;
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
    });

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [variant]);

  if (variant === "inline") {
    return (
      <select
        aria-label="Jump to section"
        value=""
        onChange={(event) => {
          const id = event.target.value;
          const target = document.getElementById(id);
          if (!target) return;
          onJump?.();
          if (engagementArticle) track("article_section_jump", { article: engagementArticle, section: id, variant });
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
          target.scrollIntoView();
        }}
      >
        <option value="" disabled>Sections</option>
        {headings.map(h => <option key={h.id} value={h.id}>{h.text}</option>)}
      </select>
    );
  }

  if (headings.length < 2) return null;

  const list = (
    <ol className="text-base leading-snug">
      {headings.map((h, index) => {
        const active = h.id === activeId;
        return (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={() => {
                if (!engagementArticle) return;
                track("article_section_jump", {
                  article: engagementArticle,
                  section: h.id,
                  variant,
                });
              }}
              aria-current={active ? "location" : undefined}
              className={`flex min-h-11 items-baseline gap-3 rounded-xl border px-3 py-2.5 ${
                active
                  ? "border-brand bg-note font-semibold text-brand-strong"
                  : "border-transparent text-muted hover:bg-paper hover:text-brand-strong"
              }`}
            >
              <span aria-hidden="true" className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums text-brand-strong">
                {String(index + 1).padStart(2, "0")}
              </span>
              {h.text}
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <nav aria-label="On this page" className="guide-rail sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain p-1">
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-strong">
        On this page
      </p>
      {list}
    </nav>
  );
}
