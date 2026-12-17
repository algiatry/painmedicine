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
      if (document.querySelector("dialog[open]")) return;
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
        className="inline-flex min-h-11 min-w-[44px] items-center justify-center gap-2 rounded-full @min-[40rem]:bg-paper font-semibold text-ink hover:bg-note focus-visible:outline-brand @min-[40rem]:border @min-[40rem]:border-edge @min-[40rem]:px-4"
      >
        <SearchIcon className="size-5 max-h-[32px] max-w-[32px]" />
        <span className="hidden @min-[40rem]:inline">Search</span>
      </Link>

      {open && (
        <Suspense fallback={<span className="sr-only" role="status">Loading search…</span>}>
          <SearchDialog onClose={onClose} />
        </Suspense>
      )}
    </>
  );
}
