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
 *   - variant="inline" → a collapsible <details> at the top of the article
 *                        for narrow screens (hidden at lg and up)
 *
 * The active section is tracked with an animation frame and highlighted
 * in the rail. With no JS (or before hydration) nothing renders, and the
 * article is fully readable on its own — this is pure enhancement.
 */
export default function ArticleToc({
  variant = "rail",
  engagementArticle,
}: {
  variant?: "rail" | "inline";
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

  if (headings.length < 2) return null;

  const list = (
    <ol className="text-base leading-snug">
      {headings.map((h) => {
        const active = h.id === activeId;
        return (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={(event) => {
                if (variant === "inline") {
                  event.currentTarget.closest("details")?.removeAttribute("open");
                }
                if (!engagementArticle) return;
                track("article_section_jump", {
                  article: engagementArticle,
                  section: h.id,
                  variant,
                });
              }}
              aria-current={active ? "location" : undefined}
              className={`flex items-center rounded-e border-s-2 ps-3 transition-colors ${
                variant === "inline" ? "min-h-11 py-2" : "py-2"
              } ${
                active
                  ? "border-brand bg-note font-semibold text-brand-strong"
                  : "border-line text-subtle hover:border-subtle hover:text-brand"
              }`}
            >
              {h.text}
            </a>
          </li>
        );
      })}
    </ol>
  );

  if (variant === "inline") {
    return (
      <details
        className="guide-menu group no-print mb-5 max-h-[60dvh] overflow-y-auto border-y border-line bg-chrome lg:hidden"
        onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 py-3 font-semibold text-brand-strong marker:content-none [&::-webkit-details-marker]:hidden">
          On this page
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="size-4 text-subtle transition-transform group-open:rotate-180"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z"
              clipRule="evenodd"
            />
          </svg>
        </summary>
        <nav aria-label="On this page" className="border-t border-line px-4 py-2">{list}</nav>
      </details>
    );
  }

  return (
    <nav aria-label="On this page" className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain p-1">
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-strong">
        On this page
      </p>
      {list}
    </nav>
  );
}
