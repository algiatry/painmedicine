import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SearchIcon from "./SearchIcon";

const groups = [
  {
    title: "Understand pain", art: "/discovery/signal.svg",
    links: [
      ["Conditions · Pain Atlas", "/conditions"],
      ["How pain works", "/understanding-pain"],
      ["Illustration library", "/illustrations"],
      ["What is pain medicine?", "/what-is-pain-medicine"],
      ["Glossary", "/glossary"],
    ],
  },
  {
    title: "Explore relief", art: "/valley.svg",
    links: [
      ["Pain relief today", "/pain-relief-today"],
      ["Treatments · Compare options", "/treatments"],
      ["Pain by situation", "/pain-relief-by-situation"],
      ["Research Observatory", "/research-observatory"],
      ["Future of pain medicine", "/future-of-pain-medicine"],
    ],
  },
  {
    title: "Plan your care", art: "/discovery/garden.svg",
    links: [
      ["Find help", "/find-help"],
      ["Pain Toolkit", "/pain-toolkit"],
      ["Your first visit", "/what-is-pain-medicine/your-first-visit"],
      ["Visit checklist", "/visit-checklist"],
      ["Reading paths", "/reading-paths"],
    ],
  },
] as const;

export default function NavLinks({ close, search }: { close: () => void; search: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary">
      <div className="grid gap-5 md:grid-cols-3">
        {groups.map(({ title, art, links }) => (
          <section key={title} className="min-w-0">
            <div className="flex items-center gap-3 md:block">
              <div className={`overflow-hidden rounded-xl ${art.includes("garden") ? "bg-[#eaf2e8]" : "bg-evergreen"}`}>
                <Image unoptimized src={art} width={300} height={100} alt="" className="h-11 w-20 object-contain md:h-24 md:w-full" />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight md:mt-4">{title}</h3>
            </div>
            <ul className="mt-2 divide-y divide-line">
              {links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} prefetch={false} onNavigate={close}
                    aria-current={pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined}
                    className="group flex min-h-11 items-center justify-between gap-2 rounded-lg px-1 py-2 font-semibold text-brand-strong hover:bg-note hover:underline aria-[current]:bg-note aria-[current]:underline">
                    {label}<span aria-hidden="true" className="motion-safe:transition-transform group-hover:translate-x-0.5">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2 text-base font-semibold text-brand-strong">
        <Link href="/about" prefetch={false} onNavigate={close} className="py-3 underline underline-offset-4">About &amp; editorial policy</Link>
        <button onClick={search} className="inline-flex min-h-11 items-center gap-2 hover:underline"><SearchIcon className="size-5" />Search guides</button>
      </div>
    </nav>
  );
}
