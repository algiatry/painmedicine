"use client";

import Link from "next/link";
import { useState } from "react";
import { medicines, filterMedicines } from "@/lib/medicineComparison";

export default function MedicineComparison() {
  const [query, setQuery] = useState("");
  const matches = filterMedicines(query);
  return (
    <div className="my-5 rounded-xl border border-line">
      <div className="no-print space-y-2 rounded-t-xl bg-note p-4 [@media(scripting:none)]:hidden">
        <label htmlFor="medicine-filter" className="block font-bold text-ink">Find a medicine, group or use</label>
        <div className="flex gap-2">
          <input type="search" id="medicine-filter" value={query} autoComplete="off" spellCheck={false}
            maxLength={80} placeholder="Try ibuprofen or nerve pain" aria-controls="medicine-table"
            aria-describedby="medicine-privacy" onChange={e => setQuery(e.target.value)}
            className="min-h-12 min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 text-base text-ink" />
          <button type="button" className="min-h-12 rounded-lg px-2 font-semibold text-brand-strong underline disabled:opacity-50"
            disabled={!query} onClick={() => setQuery("")}>Clear</button>
        </div>
        <p id="medicine-privacy" className="text-sm text-muted">Your search stays on this page. Results show matching groups. This list cannot recommend a medicine or check interactions.</p>
        <p role="status" className="text-sm font-semibold text-ink">
          {matches.length ? `Showing ${matches.length} of ${medicines.length} groups`
            : "No matching examples. Check the active ingredient on the package or ask a pharmacist."}
        </p>
        {query && matches.some(row => row.group === "Topical treatments") && (
          <p className="text-sm text-ink">
            Of the topical examples below, only diclofenac gel is an NSAID.
          </p>
        )}
        {query && matches.some(row => row.group === "Muscle relaxants") && (
          <a href="#muscle-relaxants" className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline">
            Why the cause of muscle pain matters
          </a>
        )}
      </div>
      <table id="medicine-table" className="w-full table-fixed text-left text-base">
        <caption className="sr-only">Pain medicine groups, examples, common uses and selected risks</caption>
        <thead className="max-sm:sr-only"><tr>
          {["Group and examples", "Common use", "What to check"].map(label =>
            <th key={label} scope="col" className="p-2 wrap-anywhere sm:p-4">{label}</th>)}
        </tr></thead>
        <tbody>{medicines.map(row => (
          <tr key={row.group} className={matches.includes(row)
            ? "border-t border-line align-top wrap-anywhere max-sm:grid max-sm:gap-1 max-sm:p-4"
            : "hidden print:table-row"}>
            <th scope="row" className="font-normal sm:p-4">
              <Link href={"/treatments/" + row.slug} prefetch={false}
                className="block font-semibold text-brand-strong underline underline-offset-2">{row.group}</Link>
              {row.examples}
            </th>
            <td className="sm:p-4"><span aria-hidden="true" className="font-medium sm:hidden">Common use · </span>{row.use}</td>
            <td className="sm:p-4"><span aria-hidden="true" className="font-medium sm:hidden">What to check · </span>{row.caution}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
