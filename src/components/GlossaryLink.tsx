import Link from "next/link";
import { termSlug } from "@/lib/glossary";

export default function GlossaryLink({ children }: { children: string }) {
  return (
    <Link
      href={`/glossary#${termSlug(children)}`}
      className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
    >
      {children}
    </Link>
  );
}
