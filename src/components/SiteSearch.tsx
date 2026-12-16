"use client";

import { lazy, Suspense, useEffect, useEffectEvent } from "react";
import Link from "next/link";
import SearchIcon from "./SearchIcon";

const SearchDialog = lazy(() => import("./SearchDialog"));

export default function SiteSearch({ open, onOpen, onClose }: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const openFromKeyboard = useEffectEvent(onOpen);

  // ⌘K / Ctrl+K anywhere; "/" when not already typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target?.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        openFromKeyboard();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Link
        prefetch={false}
        href="/search"
        aria-haspopup="dialog"
        onNavigate={(event) => {
          event.preventDefault();
          onOpen();
        }}
        aria-label="Search the site"
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full font-semibold text-white hover:bg-white/10 focus-visible:outline-white @min-[70rem]:border @min-[70rem]:border-white/60 @min-[70rem]:px-4"
      >
        <SearchIcon className="size-5" />
        <span className="hidden @min-[70rem]:inline">Search</span>
      </Link>

      {open && (
        <Suspense fallback={<span className="sr-only" role="status">Loading search…</span>}>
          <SearchDialog onClose={onClose} />
        </Suspense>
      )}
    </>
  );
}
