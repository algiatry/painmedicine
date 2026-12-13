"use client";

import Link from "next/link";
import { useState } from "react";

const roles = [
  ["Pain physician", "Assessment and the overall care plan."],
  ["Nurses", "Coordination, education and follow-up between visits."],
  ["Physical and occupational therapists", "Movement, strength and everyday activities."],
  ["Pain psychologist", "Sleep, stress, pacing and fear of movement."],
  ["Pharmacists and social workers", "Medicines, insurance, work and practical support."],
];

export default function CareTeam() {
  const [active, setActive] = useState(0);
  return (
    <section className="my-10 grid items-center gap-6 rounded-2xl bg-[#e2f1ea] p-5 sm:p-8 lg:grid-cols-2 dark:bg-note">
      <div>
        <h2 className="mb-3 text-3xl font-semibold text-ink sm:text-4xl">Who does what?</h2>
        <p>Teams vary by practice. Explore how each person may help.</p>
        <div className="care-controls mt-4 divide-y divide-edge">
          {roles.map(([role, description], index) => (
            <div key={role}>
              <button
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className="flex min-h-11 w-full items-center justify-between gap-3 rounded-md p-3 text-left font-semibold text-brand-strong hover:underline aria-pressed:bg-teal-800 aria-pressed:text-white forced-colors:aria-pressed:outline"
              >
                {role}<span aria-hidden="true">→</span>
              </button>
              {active === index && <p className="p-3 lg:hidden">{description}</p>}
            </div>
          ))}
        </div>
        <noscript>
          <dl>{roles.map(([role, description]) => (
            <div key={role}><dt className="mt-3 font-semibold">{role}</dt><dd>{description}</dd></div>
          ))}</dl>
        </noscript>
      </div>
      <div className="overflow-hidden rounded-xl bg-surface">
        <svg aria-hidden="true" viewBox="0 0 380 142" className="w-full bg-[#134b48]">
          {roles.map(([role], index) => (
            <g key={role} transform={`translate(${50 + index * 70} 68)`} color={index === active ? "#ffc77e" : "#87c7b7"}>
              <circle cy="-12" r={index === active ? 21 : 16} fill="currentColor" />
              {Array.from({ length: 13 }, (_, i) => (
                <path key={i} d={`M-34 ${54-i} Q0 ${-14+i*4} 34 ${54-i}`} fill="none" stroke="currentColor" />
              ))}
            </g>
          ))}
        </svg>
        <div className="p-5">
          <div className="care-controls hidden lg:block" aria-live="polite">
            <h3 className="mb-2 text-2xl font-semibold text-ink">{roles[active][0]}</h3>
            <p>{roles[active][1]}</p>
          </div>
          <Link href="/what-is-pain-medicine/the-pain-team#who" className="inline-block py-2 font-semibold text-brand-strong underline">Read about the team</Link>
        </div>
      </div>
    </section>
  );
}
