"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { guideMetrics } from "@/lib/guideMetrics";
import { citationProps } from "@/lib/referral";
import ArticleToc from "./ArticleToc";
import ReadingControls from "./ReadingControls";

type Bookmark = { node: HTMLElement; top: number };

function readingPosition(article: HTMLElement, toolbar: HTMLElement): Bookmark {
  // Above the sticky threshold the toolbar is still below the cover.
  const { top, bottom } = toolbar.getBoundingClientRect();
  const edge = top > 0 ? 0 : bottom;
  const node = Array.from(article.querySelectorAll<HTMLElement>("h1,h2,p,figure,li,dt,dd"))
    .find(item => !item.closest("nav") && item.getBoundingClientRect().bottom > edge) ?? article;
  return { node, top: node.getBoundingClientRect().top };
}

export default function GuideReader({ engagementArticle }: {
  engagementArticle?: "interventional-procedures" | "pipeline";
}) {
  const bar = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLProgressElement>(null);
  const percent = useRef<HTMLSpanElement>(null);
  const [night, setNight] = useState<boolean>();
  const [focus, setFocus] = useState(false);
  const [bookmark, setBookmark] = useState<Bookmark | null>(null);

  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const followSystem = () => setNight(media.matches);
    followSystem();
    media.addEventListener("change", followSystem);
    return () => media.removeEventListener("change", followSystem);
  }, []);

  useEffect(() => {
    const toolbar = bar.current!;
    const article = toolbar.closest("article")!;
    const estimate = article.querySelector<HTMLElement>(".guide-estimate")!;
    const words = Array.from(article.querySelectorAll(".guide-layout > div p, .guide-copy li, .editorial-reading dd"))
      .reduce((total, node) => total + node.textContent.trim().split(/\s+/).length, 0);
    const chapters = article.querySelectorAll("h2[id]").length;
    estimate.textContent = `${Math.max(1, Math.ceil(words / 220))} min read · ${chapters} sections`;

    const metrics = guideMetrics(name => trackEvent(name));
    const path = location.pathname;
    const visible = () => !document.hidden && location.pathname === path;
    let activeUntil = 0;
    const activity = () => {
      if (visible()) activeUntil = performance.now() + 30000;
    };
    const print = () => { if (visible()) metrics.action("guide_print_requested"); };
    function clicked(event: MouseEvent) {
      if (!visible() || !(event.target instanceof Element)) return;
      if (event.target.closest("[data-study-example] summary")) metrics.action("study_example_used");
      const anchor = event.target.closest("a");
      if (!anchor) return;
      if (anchor.origin === location.origin) metrics.resource(anchor.pathname);
      if (anchor.closest("[data-quick-questions]")) metrics.action("guide_shortcut_used");
      if (anchor.closest('[aria-labelledby="refs-heading"]')) metrics.action("reference_click");
      const citation = anchor.closest('[aria-labelledby="refs-heading"], .guide-copy')
        && citationProps(anchor.href, location.origin, path);
      if (citation) trackEvent("outbound_citation_click", citation);
      if (anchor.closest('[aria-labelledby="related-heading"] ul')) metrics.action("related_guide_click");
      if (anchor.closest(".guide-copy table")) metrics.action("comparison_used");
    }
    // Count use once. Never read the filter text or send a selected row.
    const filter = article.querySelector("#medicine-filter");
    const filtered = () => { if (visible()) metrics.action("comparison_filtered"); };
    filter?.addEventListener("input", filtered);
    const timer = window.setInterval(() => {
      if (metrics.tick(visible() && document.hasFocus() && performance.now() < activeUntil)) clearInterval(timer);
    }, 1000);
    const signals = ["pointerdown", "keydown", "wheel", "touchmove"];
    for (const name of signals) window.addEventListener(name, activity, { passive: true });
    window.addEventListener("beforeprint", print);
    article.addEventListener("click", clicked, true);
    let frame = 0;
    function refresh() {
      frame = 0;
      const { top, height } = article.getBoundingClientRect();
      const value = Math.round(Math.max(0, Math.min(1, -top / Math.max(1, height - innerHeight))) * 100);
      if (visible() && activeUntil > 0) metrics.depth(value);
      if (progress.current && percent.current && progress.current.value !== value) {
        progress.current.value = value;
        percent.current.textContent = value + "%";
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(refresh);
    }
    function measureToolbar() {
      toolbar.dataset.tall = String(toolbar.offsetHeight > innerHeight / 4);
      article.style.setProperty("--reader-height", toolbar.offsetHeight + "px");
      schedule();
    }
    const observer = new ResizeObserver(measureToolbar);
    observer.observe(article);
    observer.observe(toolbar);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measureToolbar);

    // Include source links in bylines and diagrams, preserving native anchors.
    function remember(event: MouseEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element && event.target.closest('a[href^="#"]');
      if (!anchor) return;
      if (anchor.getAttribute("href") === "#refs-heading") {
        const position = readingPosition(article, toolbar);
        setBookmark(previous => previous ?? position);
        article.querySelector<HTMLDetailsElement>('[aria-labelledby="refs-heading"] details')!.open = true;
      } else {
        setBookmark(null);
      }
    }
    article.addEventListener("click", remember);
    return () => {
      clearInterval(timer);
      filter?.removeEventListener("input", filtered);
      for (const name of signals) window.removeEventListener(name, activity);
      window.removeEventListener("beforeprint", print);
      article.removeEventListener("click", clicked, true);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measureToolbar);
      article.removeEventListener("click", remember);
      cancelAnimationFrame(frame);
    };
  }, []);

  function sources(returnIfBookmarked = true) {
    const toolbar = bar.current!;
    const article = toolbar.closest("article")!;
    if (returnIfBookmarked && bookmark) {
      const { node, top } = bookmark;
      setBookmark(null);
      node.setAttribute("tabindex", "-1");
      node.focus({ preventScroll: true });
      window.scrollBy(0, node.getBoundingClientRect().top - top);
      return;
    }
    const heading = article.querySelector<HTMLElement>("#refs-heading")!;
    if (!bookmark) setBookmark(readingPosition(article, toolbar));
    article.querySelector<HTMLDetailsElement>('[aria-labelledby="refs-heading"] details')!.open = true;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView();
  }

  return (
    <div ref={bar} className="guide-toolbar no-print" data-night={night} data-focus={focus}>
      <div role="group" aria-label="Reading tools" className="reader-buttons">
        <ArticleToc variant="inline" engagementArticle={engagementArticle} onJump={id => id === "refs-heading" ? sources(false) : setBookmark(null)} />
        <div className="reader-progress">
          <progress ref={progress} aria-label="Reading progress" max={100} value={0} />
          <span ref={percent} className="text-brand-strong tabular-nums" aria-hidden="true">0%</span>
        </div>
        <button popoverTarget="reader-settings" aria-label="Text size and low glare">Aa</button>
        <button aria-pressed={night ?? false} onClick={() => setNight(!night)}>Night</button>
        <button aria-pressed={focus} onClick={() => setFocus(!focus)}>Focus</button>
        <button onClick={() => sources()}>{bookmark ? "Return" : "Sources"}</button>
      </div>
      <div popover="auto" id="reader-settings" className="m-auto max-w-[92vw] rounded-xl border border-edge bg-surface p-5 text-body shadow-xl">
        <ReadingControls reader />
        <button popoverTarget="reader-settings" popoverTargetAction="hide" className="mt-3 min-h-11 font-semibold text-brand-strong underline">Done</button>
      </div>
    </div>
  );
}
