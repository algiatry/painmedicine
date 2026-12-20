"use client";

import { useState } from "react";

// Fictional groups only. No patient input, storage or event reporting.
export default function TrialExample() {
  const [comparison, setComparison] = useState(30);
  const difference = 40 - comparison;
  return (
    <section aria-labelledby="trial-example" className="my-6 rounded-2xl border border-line bg-note p-5 sm:p-7">
      <h3 id="trial-example" className="text-xl font-bold text-ink">Imagine two groups of 100 people each</h3>
      <p className="mt-2">These numbers are fictional. Suppose 40 people in the treatment group reached the study’s pain relief goal after eight weeks.</p>
      <fieldset className="no-print my-5">
        <legend className="mb-2 font-semibold">How many reached the goal with placebo?</legend>
        <div className="flex flex-wrap gap-2">
          {[10, 30, 40, 50].map(value => (
            <button type="button" key={value} onClick={() => setComparison(value)}
              aria-pressed={value === comparison}
              className="min-h-11 min-w-14 rounded-full border border-brand px-4 font-bold text-ink aria-pressed:bg-evergreen aria-pressed:text-white aria-pressed:underline">
              {value}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="my-4 space-y-4">
        {[40, comparison].map((value, index) => (
          <div key={index}>
            <div className="mb-1 flex flex-wrap justify-between gap-x-2">
              <span>{index ? "Placebo" : "Treatment"}</span>
              <strong>{value} in 100</strong>
            </div>
            <div className="h-4 overflow-hidden rounded-full bg-black/10 dark:bg-white/20" aria-hidden="true">
              <div className={index ? "h-full bg-amber-600" : "h-full bg-teal-700 dark:bg-teal-400"} style={{ width: value + "%" }} />
            </div>
          </div>
        ))}
      </div>
      <p className="font-semibold text-ink" role="status" aria-atomic="true">
        {difference === 0 ? "The same number reached the goal in each group." :
          `${Math.abs(difference)} ${difference > 0 ? "more" : "fewer"} people per 100 reached the goal with treatment than with placebo.`}
      </p>
    </section>
  );
}
