import Link from "next/link";
import { usePathname } from "next/navigation";
import GuideCard, { type GuideKey } from "./GuideCard";
import { SUPPORT_LINKS } from "@/lib/site";

const menu: GuideKey[] = ["specialty", "pain", "conditions", "treatments", "situation", "observatory"];
const utilities = [
  { label: "Relief today", href: "/pain-relief-today" },
  { label: "Pain Toolkit", href: "/pain-toolkit" },
  { label: "Your first visit", href: "/what-is-pain-medicine/your-first-visit" },
  { label: "Future of pain medicine", href: "/future-of-pain-medicine" },
  ...SUPPORT_LINKS.filter(link => ["/find-help", "/glossary", "/about"].includes(link.href)),
];

export default function NavLinks({ close, search }: { close: () => void; search: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary">
      <ul className="grid gap-3 md:grid-cols-3">
        {menu.map(name => (
          <li key={name}><GuideCard name={name} current={pathname} onNavigate={close} /></li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 text-base font-semibold text-brand-strong underline-offset-4">
        {utilities.map(({ label, href }) => (
          <Link key={href} href={href} prefetch={false} onNavigate={close}
            aria-current={pathname === href ? "page" : undefined}
            className="inline-flex min-h-11 items-center underline hover:text-brand">
            {label}
          </Link>
        ))}
        <button onClick={search} className="min-h-11 hover:underline">Search →</button>
      </div>
    </nav>
  );
}
