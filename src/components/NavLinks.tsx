"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/site";

/**
 * Primary nav links with active-section highlighting. A hub link counts as
 * active on the hub page and on every article beneath it.
 */
export default function NavLinks({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <>
      {NAV.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "true" : undefined}
              className={`${className ?? ""} inline-flex items-center min-h-11 border-b-2 text-[0.9375rem] focus-visible:outline-white transition-colors ${
                active
                  ? "border-[#acfae5] font-semibold text-[#acfae5]"
                  : "border-transparent hover:border-white/70 hover:text-[#acfae5]"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </>
  );
}
