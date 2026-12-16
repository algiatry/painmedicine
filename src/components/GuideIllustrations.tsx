"use client";

import { useEffect, useRef, useState } from "react";

type Entry = { title: string; figure: HTMLElement };

// Read the existing accessible titles after hydration. This avoids shipping
// the illustration library or a second set of captions to every guide.
export default function GuideIllustrations() {
  const holder = useRef<HTMLDivElement>(null);
  const [entries, setEntries] = useState<Entry[]>([]);

  useEffect(() => {
    const article = holder.current!.closest("article")!;
    const frame = requestAnimationFrame(() => {
      const figures = article.querySelectorAll<HTMLElement>(".guide-copy figure");
      const items: Entry[] = [];
      for (const figure of figures) {
        const title = figure.dataset.figureTitle ?? figure.querySelector('svg[role="img"] title')?.textContent;
        if (title) items.push({ title, figure });
      }
      setEntries(items);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={holder} id="guide-illustrations" className="no-print">
      {entries.length > 0 && (
        <nav aria-label="Illustrations" className="mt-7 rounded-lg bg-paper px-5 py-4">
          <p className="guide-label">Illustrations</p>
          {entries.map(({ figure, title }, i) => (
            <button key={title} type="button" className="flex min-h-11 w-full cursor-pointer items-baseline gap-3 border-b border-line py-3 text-left font-semibold text-brand-strong last:border-0 hover:underline"
              onClick={() => {
                figure.tabIndex = -1;
                figure.focus({ preventScroll: true });
                figure.scrollIntoView();
              }}>
              <span className="text-sm tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              {title}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
