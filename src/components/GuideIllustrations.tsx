"use client";

// Render the titles in the first response. Resolve DOM targets only on activation.
export default function GuideIllustrations({ titles }: { titles: string[] }) {
  return (
    <div id="guide-illustrations" className="no-print">
      {titles.length > 0 && (
        <nav aria-label="Illustrations" className="mt-7 rounded-lg bg-paper px-5 py-4">
          <p className="guide-label">Illustrations</p>
          {titles.map((title, i) => (
            <button key={i} type="button" className="flex min-h-11 w-full cursor-pointer items-baseline gap-3 border-b border-line py-3 text-left font-semibold text-brand-strong last:border-0 hover:underline"
              onClick={event => {
                const figure = event.currentTarget.closest("article")?.querySelectorAll<HTMLElement>(
                  '.guide-copy figure:is([data-figure-title], :has(svg[role="img"] title))'
                )[i];
                if (!figure) return;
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
