"use client";

import { useState, type ReactNode } from "react";
import type { Phase } from "@/lib/pipeline";

const stages = [
  ["Discovery", "What could change?", "Researchers identify a possible target and look for compounds that might affect it."],
  ["Preclinical", "What happens in early tests?", "Laboratory and animal studies examine effects and safety before testing in people."],
  ["Human trials", "What do the phases mean?", "Phase 1 focuses on safety. Phase 2 explores benefit and side effects. Phase 3 tests results in larger groups. Phases can overlap."],
  ["FDA review", "What does the FDA assess?", "Reviewers examine the evidence for a proposed use, including benefits, risks and manufacturing quality. A decision can require more data."],
  ["Approval", "Who is it approved for?", "Check the exact condition and patient population in the label. Approval for one use does not establish benefit for another."],
  ["Follow-up", "What happens over time?", "After approval, safety monitoring continues. Longer studies can help reveal uncommon harms and how long benefits last."],
];

const button = "min-h-11 border border-edge bg-surface px-3 py-2 text-base font-semibold text-ink hover:border-brand aria-pressed:bg-teal-800 aria-pressed:text-white forced-colors:aria-pressed:outline";

export function DevelopmentStages() {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="research-controls mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6" role="group" aria-label="Drug development stages">
        {stages.map(([name], index) => (
          <button key={name} type="button" className={button + " rounded-lg text-left wrap-anywhere"}
            aria-pressed={index === active} onClick={() => setActive(index)}>
            <span aria-hidden="true" className="mb-1 block text-sm tracking-wider">0{index + 1}</span>
            {name}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-[#e4f1eb] p-5 dark:bg-note" aria-live="polite">
        {stages.map(([name, question, text], index) => (
          <div key={name} className={index === active ? "" : "research-inactive"}>
            <h3 className="text-2xl font-semibold text-ink">{question}</h3>
            <p className="mt-2">{text}</p>
          </div>
        ))}
        <a className="mt-3 inline-block font-semibold text-brand-strong underline underline-offset-4"
          href="https://www.fda.gov/patients/learn-about-drug-and-device-approvals/drug-development-process">
          FDA drug development overview
        </a>
      </div>
    </>
  );
}

// The server renders the records, including all sources. Only the filter is interactive.
type Group = { phase: Phase; count: number; records: ReactNode };

export function ResearchFilter({ groups }: { groups: Group[] }) {
  const [filter, setFilter] = useState<Phase | "All">("All");
  const count = groups.reduce((sum, group) =>
    filter === "All" || group.phase === filter ? sum + group.count : sum, 0);
  const choices: (Phase | "All")[] = ["All", ...groups.map((group) => group.phase)];
  return (
    <>
      <div className="research-controls my-5 flex flex-wrap gap-2" role="group" aria-label="Filter by development status">
        {choices.map((phase) => (
          <button key={phase} type="button" className={button + " rounded-full"}
            aria-pressed={filter === phase} onClick={() => setFilter(phase)}>
            {phase}
          </button>
        ))}
      </div>
      <p role="status" className="research-controls font-semibold">{count} {count === 1 ? "entry" : "entries"}</p>
      {groups.map(({ phase, records }) => (
        <div key={phase} hidden={filter !== "All" && filter !== phase}>{records}</div>
      ))}
    </>
  );
}
