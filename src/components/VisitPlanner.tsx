"use client";

import Link from "next/link";
import { useState } from "react";
import { VISIT_ITEMS, VISIT_QUESTIONS } from "@/lib/visit-questions";

export default function VisitPlanner() {
  // Deliberately keep selections in component memory only.
  const [selected, setSelected] = useState<string[]>([]);
  const count = VISIT_QUESTIONS.filter((q) => selected.includes(q)).length;
  const all = count === VISIT_QUESTIONS.length;

  function choice(text: string) {
    return (
      <label key={text} className="flex min-h-11 cursor-pointer items-start gap-3 border-b border-current/20 py-3">
        <input
          type="checkbox"
          autoComplete="off"
          checked={selected.includes(text)}
          onChange={() => setSelected((prev) => prev.includes(text) ? prev.filter((t) => t !== text) : [...prev, text])}
          className="mt-1 size-5 shrink-0 accent-teal-700"
        />
        {text}
      </label>
    );
  }

  return (
    <section id="plan-visit" className="visit-plan my-10 grid scroll-mt-24 items-start gap-6 rounded-2xl bg-[#103d3c] p-5 text-white forced-colors:bg-[Canvas] forced-colors:text-[CanvasText] sm:p-8 lg:grid-cols-2">
      <div>
        <div className="no-print space-y-4">
          <h2 className="text-3xl font-semibold sm:text-4xl">Bring your questions.</h2>
          <p>Choose what matters to you. Print the questions you select with a checklist and space for notes.</p>
          <div className="care-controls flex flex-wrap gap-3">
            <button type="button" onClick={() => window.print()} className="rounded-lg bg-[#ffcd88] px-4 py-3 font-semibold text-[#103d3c] hover:underline">Print or save as PDF</button>
            <button type="button" onClick={() => setSelected([])} className="rounded-lg border px-4 py-3 font-semibold hover:underline">Clear selections</button>
          </div>
          <noscript>Use your browser’s Print command to save your selections.</noscript>
          <p className="text-base">Your selections stay on this page. Print or save a copy before leaving.</p>
        </div>
        <div className="hidden print:block">
          <h2>My pain care visit</h2>
          <p>Appointment __________________________________</p>
        </div>
        <h3 className="mt-5 text-2xl font-semibold">What to bring</h3>
        {VISIT_ITEMS.map(choice)}
        <Link href="/what-is-pain-medicine/your-first-visit#during" className="no-print mt-3 inline-block py-2 font-semibold underline">What happens at the appointment?</Link>
      </div>
      <div className="visit-questions rounded-xl bg-surface p-4 text-body sm:p-6">
        <h3 className="text-2xl font-semibold">My questions</h3>
        <div className="care-controls no-print">
          <p role="status" className="my-2 text-base">{count} of {VISIT_QUESTIONS.length} selected · {selected.length - count} of {VISIT_ITEMS.length} items ready</p>
          <progress className="w-full accent-teal-700" aria-label="Questions selected" value={count} max={VISIT_QUESTIONS.length} />
        </div>
        {VISIT_QUESTIONS.map(choice)}
        <button
          type="button"
          className="care-controls no-print mt-2 min-h-11 font-semibold text-brand-strong underline"
          onClick={() => setSelected((prev) => [
            ...VISIT_ITEMS.filter((item) => prev.includes(item)),
            ...(all ? [] : VISIT_QUESTIONS),
          ])}
        >
          {all ? "Deselect all questions" : "Select all questions"}
        </button>
        <div className="hidden print:block">
          <h3>Notes and next steps</h3>
          {[1, 2, 3].map((i) => <div key={i} className="h-9 border-b border-gray-400" />)}
          <p className="mt-4 text-sm">PainMedicine.com · First visit checklist</p>
        </div>
      </div>
    </section>
  );
}
