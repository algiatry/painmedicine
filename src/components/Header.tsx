"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import HubIcon from "@/components/HubIcon";
import { usePathname } from "next/navigation";
import { SITE, NAV, SUPPORT_LINKS } from "@/lib/site";
import BrandMark from "@/components/BrandMark";
import NavLinks from "@/components/NavLinks";
import SiteSearch from "@/components/SiteSearch";

/** Quick links surfaced in the mobile menu footer. */
const MOBILE_UTILITY = [
  { label: "What to ask your clinician", href: "/what-is-pain-medicine/your-first-visit" },
  ...SUPPORT_LINKS.filter((link) => ["/find-help", "/glossary", "/about"].includes(link.href)),
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Deepen the header's edge once the page has scrolled past the hero top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      onKeyDown={(event) => {
        if (!open || event.key !== "Escape" || event.defaultPrevented) return;
        if (event.target instanceof Element && event.target.closest("dialog")) return;
        setOpen(false);
        menuButton.current?.focus();
      }}
      className={`@container sticky top-0 z-40 border-b bg-[#103d3c] transition-shadow ${
        scrolled
          ? "border-line shadow-[0_1px_12px_-4px_rgb(15_23_42/0.12)] dark:shadow-[0_1px_12px_-4px_rgb(0_0_0/0.5)]"
          : "border-line/70"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-2 py-3 text-white @min-[70rem]:py-4 @min-[70rem]:gap-6">
          <Link
            href="/"
            className="flex min-h-11 min-w-[44px] items-center gap-2 focus-visible:outline-white"
            aria-label={`${SITE.shortName} home`}
          >
            <BrandMark
              size={40}
              className="size-8 shrink-0 rounded-[28%] ring-1 ring-white/35 @min-[70rem]:size-10"
            />
            <span className="hidden @min-[20rem]:inline text-xl font-semibold tracking-tight @min-[70rem]:text-[1.4375rem]">
              {SITE.shortName}
            </span>
          </Link>

          <nav aria-label="Primary" className="ml-auto hidden @min-[70rem]:block">
            <ul className="flex items-center gap-3 @min-[80rem]:gap-5">
              <NavLinks />
            </ul>
          </nav>

          <div className="ml-auto flex items-center @min-[70rem]:ml-0">
          <SiteSearch />
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-1 inline-flex size-11 items-center justify-center rounded-md transition-colors hover:bg-white/10 focus-visible:outline-white @min-[70rem]:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
          id="mobile-menu"
          hidden={!open}
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-line bg-chrome @min-[70rem]:hidden"
        >
          <nav
            aria-label="Primary mobile"
            className="mx-auto max-w-6xl px-4 sm:px-6 py-3"
          >
            <ul className="flex flex-col">
              {NAV.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-lg px-1 py-3 @min-[20rem]:px-3 wrap-anywhere text-[0.9375rem] transition-colors ${
                        active
                          ? "bg-note font-semibold text-brand-strong"
                          : "font-medium text-body hover:bg-sunken hover:text-brand"
                      }`}
                    >
                      <HubIcon href={item.href} className="hidden size-4 shrink-0 @min-[20rem]:block" />
                      {item.label}
                      <span aria-hidden="true" className="ml-auto hidden text-faint @min-[20rem]:inline">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 border-t border-line px-1 pt-3 @min-[20rem]:px-3">
              {MOBILE_UTILITY.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-11 items-center wrap-anywhere text-sm font-medium text-subtle underline underline-offset-2 hover:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
    </header>
  );
}
