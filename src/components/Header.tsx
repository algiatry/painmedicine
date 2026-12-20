"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { SITE, NAV } from "@/lib/site";
import BrandMark from "@/components/BrandMark";
import NavLinks from "@/components/NavLinks";
import SiteSearch from "@/components/SiteSearch";

export default function Header() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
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
    const element = header.current!;
    const measure = () => { element.dataset.tall = String(element.offsetHeight > innerHeight / 4); };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("resize", measure);
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header ref={header}
      className={`@container sticky data-[tall=true]:static top-0 z-40 border-b bg-chrome transition-shadow ${
        scrolled
          ? "border-line shadow-[0_1px_12px_-4px_rgb(15_23_42/0.12)] dark:shadow-[0_1px_12px_-4px_rgb(0_0_0/0.5)]"
          : "border-line"
      }`}
    >
      <div className="mx-auto max-w-6xl px-2 sm:px-6">
        <div className="flex items-center justify-between gap-1 py-3 @min-[62rem]:py-4 text-ink @min-[62rem]:gap-4">
          <Link
            href="/" prefetch={false}
            className="flex min-h-11 min-w-[44px] items-center gap-2 focus-visible:outline-brand"
            aria-label={`${SITE.shortName} home`}
          >
            <BrandMark
              size={40}
              className="size-8 max-h-[44px] max-w-[44px] shrink-0 @min-[62rem]:size-10"
            />
            <span className="hidden @min-[18rem]:inline text-lg @min-[30rem]:text-xl font-semibold tracking-tight @min-[62rem]:text-[1.4375rem]">
              {SITE.shortName}
            </span>
          </Link>

          <div className="ml-auto flex items-center justify-end gap-1 @min-[18rem]:whitespace-nowrap text-base font-semibold @min-[62rem]:gap-4">
            <button type="button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}
              className="order-last inline-flex min-h-11 min-w-[44px] items-center justify-center rounded-md hover:bg-note focus-visible:outline-brand @min-[62rem]:order-first @min-[62rem]:text-brand-strong @min-[62rem]:px-4 [@media(scripting:none)]:hidden">
              <span className="hidden @min-[62rem]:inline">Explore <svg aria-hidden="true" className="ms-1 inline size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m4 6 4 4 4-4" /></svg></span>
              <span className="@min-[62rem]:hidden">
                <span className="sr-only">Open menu</span>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 max-h-[32px] max-w-[32px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </span>
            </button>
            {[
              ["/illustrations", "Illustration library"],
              ["/conditions", "Conditions"],
              ["/treatments", "Treatments"],
              ["/pain-relief-today", "Relief today"],
            ].map(([href, label]) => (
              <Link key={href} href={href} prefetch={false}
                aria-current={pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined}
                className="hidden min-h-11 items-center border-b-2 border-transparent hover:underline aria-[current]:border-brand aria-[current]:text-brand-strong @min-[62rem]:inline-flex">
                {label}
              </Link>
            ))}
            <SiteSearch open={searchOpen} onOpen={search} onClose={() => setSearchOpen(false)} />
          </div>
        </div>
      </div>
      <dialog ref={menu} aria-labelledby="guide-title" onClick={event => {
        if (event.target === event.currentTarget) close();
      }} className="m-0 h-dvh max-h-dvh w-full max-w-none scroll-pt-24 overscroll-contain bg-chrome p-0 text-ink shadow-xl backdrop:bg-slate-950/60 md:inset-x-0 md:bottom-auto md:top-[min(5rem,11dvh)] md:mx-auto md:h-fit md:max-h-[87dvh] md:w-[94%] md:max-w-5xl md:rounded-2xl md:border md:border-line">
        <div className="px-4 pb-3 wrap-anywhere sm:px-7">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-chrome py-4">
            <h2 id="guide-title" className="text-2xl font-semibold sm:text-3xl">Explore guides</h2>
            <button type="button" onClick={close} aria-label="Close menu" className="size-[44px] shrink-0 rounded-full border border-edge text-2xl hover:bg-note focus-visible:outline-offset-2">×</button>
          </div>
          <NavLinks close={close} search={search} />
        </div>
      </dialog>
      <noscript>
        <details className="px-4 pb-2 text-ink">
          <summary>Explore guides</summary>
          <Link href="/illustrations" className="block py-2 underline">Illustration library</Link>
          {NAV.map(item => <Link key={item.href} href={item.href} className="block py-2 underline">{item.label}</Link>)}
        </details>
      </noscript>
    </header>
  );
}
