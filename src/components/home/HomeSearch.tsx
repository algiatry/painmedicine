"use client";

import { lazy, Suspense, useState } from "react";
import Link from "next/link";
import SearchIcon from "../SearchIcon";

const SearchDialog = lazy(() => import("../SearchDialog"));

export default function HomeSearch() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}
        className="flex min-h-11 items-center gap-2 text-[#b2ebe1] [@media(scripting:none)]:hidden">
        <SearchIcon className="size-5" /> Find a guide
      </button>
      <noscript><Link href="/search">Find a guide</Link></noscript>
      {open && (
        <Suspense fallback={<span role="status">Loading search…</span>}>
          <SearchDialog onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
