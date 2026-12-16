"use client";

import { useState } from "react";
import GuideCard from "./GuideCard";

const groups = [
  { label: "Explore", cards: ["pain", "conditions", "treatments"] },
  { label: "Everyday help", cards: ["today", "situation", "visit"] },
  { label: "Research", cards: ["observatory", "pipeline", "future"] },
] as const;

export default function GuideDiscovery() {
  const [selected, setSelected] = useState(0);
  return (
    <nav aria-label="Patient pathways" className="mx-auto max-w-6xl px-5 py-6 sm:px-6 lg:py-9">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[1.625rem] leading-tight font-semibold tracking-tight text-ink sm:text-3xl lg:text-4xl">
          Where would you like to start?
        </h2>
        <div className="flex flex-wrap gap-1.5 [@media(scripting:none)]:hidden" role="group" aria-label="Guide categories">
          {groups.map(({ label }, i) => (
            <button key={label} aria-pressed={i === selected} onClick={() => setSelected(i)}
              className="min-h-11 rounded-full border border-edge px-3 text-sm font-semibold text-brand-strong hover:underline aria-pressed:bg-evergreen aria-pressed:text-white sm:text-base forced-colors:aria-pressed:underline">
              {label}
            </button>
          ))}
        </div>
      </div>
      {groups.map(({ label, cards }, i) => (
        <ul key={label} aria-label={label}
          className={`grid gap-2.5 md:grid-cols-3 md:gap-5 ${i !== selected ? "hidden [@media(scripting:none)]:grid" : ""} [@media(scripting:none)]:mb-3`}>
          {cards.map(name => <li key={name}><GuideCard name={name} /></li>)}
        </ul>
      ))}
    </nav>
  );
}
