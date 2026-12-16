"use client";

import { lazy, Suspense, useState } from "react";
import Link from "next/link";
import SearchIcon from "../SearchIcon";

const SearchDialog = lazy(() => import("../SearchDialog"));

export default function HomeSearch() {
  const [term, setTerm] = useState("");
  const [search, setSearch] = useState<string>();
  return (
    <div className="mt-5 max-w-[35rem] md:mt-7">
      {/* No field name: even before hydration, the query stays out of the URL. */}
      <form
        role="search"
        action="/search"
        onSubmit={(event) => {
          event.preventDefault();
          setSearch(term.trim());
        }}
        className="flex items-center gap-2 rounded-lg border border-[#a8c4cf] bg-surface p-1.5 ps-3 shadow-sm sm:gap-3 sm:ps-4 [@media(scripting:none)]:hidden"
      >
        <SearchIcon className="size-5 shrink-0" />
        <input
          type="search"
          autoComplete="off"
          aria-label="Search guides"
          placeholder="Search guides"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          className="min-h-11 min-w-0 flex-1 text-base text-ink placeholder:text-muted sm:text-lg"
        />
        <button className="min-h-11 rounded-md bg-[#00655f] px-4 font-semibold text-white hover:underline sm:px-5">
          Search
        </button>
      </form>
      <noscript>
        <Link href="/search" className="font-semibold underline">
          Search guides
        </Link>
      </noscript>
      <div className="mt-1 flex flex-wrap items-center gap-x-3 text-base sm:gap-x-5 [@media(scripting:none)]:hidden">
        Try{" "}
        {["Back pain", "Migraine", "Sleep"].map((topic) => (
          <button
            key={topic}
            className="min-h-11 font-semibold text-brand-strong underline underline-offset-4"
            onClick={() => setSearch(topic)}
          >
            {topic}
          </button>
        ))}
      </div>
      {search !== undefined && (
        <Suspense fallback={<span role="status">Loading search…</span>}>
          <SearchDialog initialQuery={search} onClose={() => setSearch(undefined)} />
        </Suspense>
      )}
    </div>
  );
}
