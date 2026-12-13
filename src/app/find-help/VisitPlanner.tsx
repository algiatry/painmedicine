"use client";

import { useState } from "react";
import { VISIT_QUESTIONS } from "@/lib/visit-questions";
import styles from "./help.module.css";

export default function VisitPlanner() {
  const [chosen, setChosen] = useState<string[]>([]);

  function printSelected() {
    document.body.classList.add(styles.printing);
    try {
      window.print();
    } finally {
      document.body.classList.remove(styles.printing);
    }
  }

  return (
    <>
      <fieldset className="mt-5 min-w-0">
        <legend>Choose questions to print or save as a PDF. Selections stay on this page and clear on reload.</legend>
        {VISIT_QUESTIONS.map(question => (
          <label key={question} className="flex cursor-pointer gap-3 border-b border-line py-4 has-checked:bg-note">
            <input type="checkbox" autoComplete="off" className="mt-1 size-5 shrink-0 accent-teal-800"
              checked={chosen.includes(question)}
              onChange={event => setChosen(event.target.checked
                ? [...chosen, question]
                : chosen.filter(item => item !== question))} />
            {question}
          </label>
        ))}
        <div className={styles.controls}>
          <output className="mr-auto">{chosen.length} {chosen.length === 1 ? "question" : "questions"} selected</output>
          <button type="button" onClick={printSelected} disabled={!chosen.length}
            className="min-h-11 rounded-lg bg-teal-800 px-4 py-2 font-semibold text-white disabled:opacity-50">
            Print my questions
          </button>
          <button type="button" onClick={() => setChosen([])} className="min-h-11 px-3 underline">Clear</button>
        </div>
      </fieldset>
      <div className={styles.paper}>
        <h2 className="text-2xl font-bold">Questions for my visit</h2>
        <ol className="list-decimal pl-6">
          {VISIT_QUESTIONS.filter(q => chosen.includes(q)).map(q => (
            <li key={q} className="break-inside-avoid border-b py-8">{q}</li>
          ))}
        </ol>
      </div>
    </>
  );
}
