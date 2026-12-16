"use client";

import { useId, useRef, useState, type ReactNode } from "react";

export default function DiagramFrame({ children, className, scrollLabel }: {
  children: ReactNode;
  className: string;
  scrollLabel?: string;
}) {
  const id = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState(1);
  const enlarged = zoom > 1;
  const label = scrollLabel ?? (enlarged ? "Enlarged diagram" : undefined);

  function resize(scale: number) {
    setZoom(scale);
    if (scale === 1) {
      viewport.current?.scrollTo(0, 0);
      trigger.current?.focus({ preventScroll: true });
    }
  }

  return (
    <div className="diagram-frame" data-enlarged={enlarged}
      onKeyDown={(event) => {
        if (enlarged && event.key === "Escape") {
          event.preventDefault();
          resize(1);
        }
      }}>
      <div className="diagram-tools">
        <button type="button" ref={trigger} aria-controls={id} aria-expanded={enlarged}
          onClick={() => resize(enlarged ? 1 : 1.5)}>
          <span aria-hidden="true" className="text-xl leading-none">{enlarged ? "−" : "+"}</span>
          {enlarged ? "Reset" : "Enlarge diagram"}
        </button>
        {enlarged && (
          <>
            <label className="flex items-center gap-2">
              Zoom
              <select value={zoom} onChange={(event) => resize(Number(event.target.value))}>
                <option value={1.5}>150%</option>
                <option value={2}>200%</option>
                <option value={3}>300%</option>
              </select>
            </label>
            <p className="w-full text-sm text-muted">Scroll or use the arrow keys inside the diagram. Press Escape to reset.</p>
          </>
        )}
      </div>
      <div id={id} ref={viewport} className={`diagram-viewport ${className}`} role={label ? "region" : undefined}
        aria-label={label} tabIndex={label ? 0 : undefined} style={{ "--diagram-scale": zoom } as React.CSSProperties}>
        {children}
      </div>
    </div>
  );
}
