import Image from "next/image";
import Link from "next/link";

const paths = [
  { href: "/pain-relief-by-situation#goals", label: "Guides by goal", art: "/clinical/medicine.webp" },
  { href: "/conditions", label: "Conditions A–Z", art: "/clinical/spine.webp" },
  { href: "/treatments", label: "Treatment options", art: "/clinical/therapy.webp" },
  { href: "/what-is-pain-medicine/your-first-visit", label: "Your first visit" },
  { href: "/find-help", label: "Find a pain specialist" },
  { href: "/glossary", label: "Glossary" },
];

export default function SearchBrowsePaths({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Browse guides" className="mt-3 grid gap-2 sm:grid-cols-3">
      {paths.map(({ href, label, art }) => (
        <Link
          key={href}
          href={href}
          prefetch={false}
          onNavigate={onNavigate}
          className={art
            ? "group flex items-center overflow-hidden rounded-xl border border-line bg-surface hover:border-brand sm:flex-col"
            : "flex min-h-11 items-center justify-between gap-2 px-1 font-semibold text-brand-strong hover:underline sm:justify-center sm:text-center"}
        >
          {art ? (
            <>
              <span className="relative h-16 w-1/3 shrink-0 bg-plate sm:h-20 sm:w-full">
                <Image alt="" src={art} fill unoptimized className="object-cover" />
              </span>
              <span className="p-3 font-sans text-lg leading-tight font-semibold text-ink group-hover:underline sm:text-center">{label}</span>
            </>
          ) : (
            <>{label} <span aria-hidden="true">→</span></>
          )}
        </Link>
      ))}
    </nav>
  );
}
