"use client";

import { useState } from "react";

export default function VisitQuestions({ questions }: { questions: string[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const list = questions.filter(question => selected.includes(question));

  function download() {
    const text = ["Questions for my visit", "", ...list.map(q => "- " + q), "", "PainMedicine.com"].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "visit-questions.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  return (
    <fieldset className="my-5 min-w-0 rounded-xl border border-line bg-surface px-4 pb-4">
      <legend className="px-1 font-bold text-ink">Choose questions for your next visit</legend>
      {questions.map(question => (
        <label key={question} className="flex min-h-12 cursor-pointer items-start gap-3 border-b border-line py-3">
          <input type="checkbox" autoComplete="off" className="mt-1 size-5 shrink-0 accent-brand-strong"
            checked={selected.includes(question)}
            onChange={event => setSelected(event.target.checked
              ? [...selected, question] : selected.filter(q => q !== question))} />
          {question}
        </label>
      ))}
      <div className="no-print mt-4 space-y-3 [@media(scripting:none)]:hidden">
        <p className="text-sm text-muted">Selections stay on this page. Reloading clears them. Keep downloaded files private.</p>
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" className="min-h-11 rounded-lg bg-brand-strong px-4 py-2 font-bold text-paper disabled:opacity-60"
            disabled={!list.length} onClick={download}>Download questions (.txt)</button>
          <span role="status" className="text-sm">{list.length} of {questions.length} selected</span>
        </div>
      </div>
    </fieldset>
  );
}
