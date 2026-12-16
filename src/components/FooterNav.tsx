"use client";

import Link from "next/link";
import { FOOTER_NAV } from "@/lib/footerNav";

// Prerender all links, but send only the group name in Flight. The header
// already loads NAV and SUPPORT_LINKS in the shared client bundle.
export default function FooterNav({ title }: { title: keyof typeof FOOTER_NAV }) {
  const tools = title === "Patient tools";
  const links = FOOTER_NAV[title];
  return (
    <nav aria-label={title} className={tools ? "col-span-full row-start-2 border-y border-[#49706c] py-4 @min-[54rem]:col-auto @min-[54rem]:row-auto @min-[54rem]:border-0 @min-[54rem]:py-0" : undefined}>
      <p className="mb-2 font-serif text-xl font-semibold text-seafoam">{title}</p>
      <ul className={tools ? "flex flex-wrap gap-x-5 @min-[54rem]:block" : undefined}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} prefetch={false} className="inline-flex min-h-11 items-center py-1 underline-offset-4 hover:underline @min-[54rem]:min-h-8">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
