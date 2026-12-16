"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SITE, NAV } from "@/lib/site";
import BrandMark from "@/components/BrandMark";
import NavLinks from "@/components/NavLinks";
import SiteSearch from "@/components/SiteSearch";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  function close() {
    menu.current?.close();
  }
  function search() {
    close();
    setSearchOpen(true);
  }

  // Deepen the header's edge once the page has scrolled past the hero top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`@container sticky top-0 z-40 border-b bg-[#103d3c] transition-shadow ${
        scrolled
          ? "border-line shadow-[0_1px_12px_-4px_rgb(15_23_42/0.12)] dark:shadow-[0_1px_12px_-4px_rgb(0_0_0/0.5)]"
          : "border-line/70"
      }`}
    >
      <div className="mx-auto max-w-6xl px-2 sm:px-6">
        <div className="flex items-center justify-between gap-1 py-3 text-white @min-[70rem]:py-4 @min-[70rem]:gap-6">
          <Link
            href="/"
            className="flex min-h-11 min-w-[44px] items-center gap-2 focus-visible:outline-white"
            aria-label={`${SITE.shortName} home`}
          >
            <BrandMark
              size={40}
              className="size-8 shrink-0 rounded-[28%] ring-1 ring-white/35 @min-[70rem]:size-10"
            />
            <span className="hidden @min-[23rem]:inline text-base @min-[30rem]:text-xl font-semibold tracking-tight @min-[70rem]:text-[1.4375rem]">
              {SITE.shortName}
            </span>
          </Link>

          <div className="ml-auto flex flex-wrap items-center justify-end gap-x-1 font-semibold @min-[70rem]:gap-x-6">
            <button type="button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}
              className="order-last inline-flex min-h-11 min-w-11 items-center justify-center rounded-md hover:bg-white/10 focus-visible:outline-white @min-[70rem]:order-first [@media(scripting:none)]:hidden">
              <span className="hidden @min-[70rem]:inline">Explore guides <span aria-hidden="true">⌄</span></span>
              <span className="@min-[70rem]:hidden">
                <span className="sr-only">Open menu</span>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </span>
            </button>
            <Link href="/pain-toolkit" prefetch={false} className="hidden py-3 hover:underline @min-[70rem]:block">Pain Toolkit</Link>
            <Link href="/find-help" className="hidden py-3 hover:underline @min-[70rem]:block">Find help</Link>
            <Link href="/pain-relief-today" prefetch={false}
              className="inline-flex min-h-11 items-center rounded-full bg-[#ffda94] px-3 text-sm text-[#103c3b] hover:underline @min-[30rem]:px-5 @min-[30rem]:text-base">
              Relief today
            </Link>
            <SiteSearch open={searchOpen} onOpen={search} onClose={() => setSearchOpen(false)} />
          </div>
        </div>
      </div>
      <dialog ref={menu} aria-labelledby="guide-title" onClick={event => {
        if (event.target === event.currentTarget) close();
      }} className="m-0 h-dvh max-h-dvh w-full max-w-none scroll-pt-24 overscroll-contain bg-chrome p-0 text-ink shadow-xl backdrop:bg-slate-950/60 lg:mx-auto lg:mt-20 lg:h-auto lg:max-h-[calc(100dvh-6rem)] lg:max-w-5xl lg:rounded-b-3xl">
        <div className="min-h-full px-4 pb-6 wrap-anywhere sm:px-7 lg:min-h-0">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-chrome py-4">
            <h2 id="guide-title" className="text-2xl font-semibold sm:text-3xl">Explore guides</h2>
            <button type="button" onClick={close} aria-label="Close menu" className="size-[44px] shrink-0 rounded-full border border-edge text-2xl hover:bg-note">×</button>
          </div>
          <NavLinks close={close} search={search} />
        </div>
      </dialog>
      <noscript>
        <details className="px-4 pb-2 text-white">
          <summary>Explore guides</summary>
          {NAV.map(item => <Link key={item.href} href={item.href} className="block py-2 underline">{item.label}</Link>)}
        </details>
      </noscript>
    </header>
  );
}
