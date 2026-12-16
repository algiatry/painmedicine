"use client";

import Image from "next/image";
import { useState } from "react";

const steps = [
  { name: "Nerves", phrase: "specialized nerve endings called nociceptors", x: 55, y: 310 },
  { name: "Spinal cord", phrase: "spinal cord can turn the volume up or down", x: 293, y: 220 },
  { name: "Brain", phrase: "brain builds the final experience of hurting", x: 368, y: 109 },
];

export default function PainSignal({ answer }: { answer: string }) {
  const [selected, setSelected] = useState(0);
  const step = steps[selected];
  const start = answer.indexOf(step.phrase);
  const button = "min-h-11 border border-edge bg-surface font-semibold text-brand-strong hover:border-brand aria-pressed:bg-[#00655f] aria-pressed:text-white forced-colors:aria-pressed:outline";

  return (
    <>
      <div className="space-y-4">
        <div className="signal-tools flex flex-wrap gap-2 rounded-xl border border-line bg-paper p-2">
          {steps.map(({ name }, i) => (
            <button key={name} type="button" className={button + " rounded-lg px-4 text-base"} aria-pressed={selected === i} onClick={() => setSelected(i)}>
              {i + 1}. {name}
            </button>
          ))}
        </div>
        <p className="border-s-4 border-brand ps-4">
          {start < 0 ? answer : (
            <>
              {answer.slice(0, start)}
              <mark className="bg-amber-100 text-slate-900 underline decoration-amber-700 underline-offset-4">{step.phrase}</mark>
              {answer.slice(start + step.phrase.length)}
            </>
          )}
        </p>
        <span role="status" className="sr-only">{step.name}. {start >= 0 ? step.phrase : answer}</span>
      </div>
      <figure className="mx-auto w-full max-w-lg rounded-xl border border-line bg-paper p-3 sm:p-5 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-center">
        <div className="relative">
          <Image unoptimized loading="eager" src="/atlas/pain-signal.svg" width={530} height={405} alt="" className="w-full" />
          {steps.map(({ name, x, y }, i) => (
            <button key={name} type="button" aria-label={`${i + 1}. ${name}`} aria-pressed={selected === i}
              className={button + " signal-tools absolute size-11 rounded-full -translate-x-1/2 -translate-y-1/2 ring-2 ring-teal-800/30 aria-pressed:ring-4 aria-pressed:ring-amber-400/70"}
              style={{ left: `${x / 530 * 100}%`, top: `${y / 405 * 100}%` }}
              onClick={() => setSelected(i)}>
              {i + 1}
            </button>
          ))}
        </div>
        <figcaption className="mt-3 text-center text-base text-muted">A simplified view of pain signaling</figcaption>
      </figure>
    </>
  );
}
