import Link from "next/link";
import { researchTopics } from "@/lib/researchTopics";

export default function ResearchReading() {
  return (
    <nav aria-label="Study comparisons" className="grid gap-4 sm:grid-cols-2">
      <Link href="/future-of-pain-medicine/reading-clinical-trials" className="rounded-xl border border-line bg-note p-5 hover:border-brand">
        <span className="block text-xl font-semibold text-brand-strong underline underline-offset-4">How to read clinical trial results</span>
        <span className="mt-2 block text-body">Try a fictional study. Change how many people improve with placebo and see how the treatment benefit changes.</span>
      </Link>
      {researchTopics.map(page => (
        <Link key={page.path} href={page.path} className="rounded-xl border border-line bg-surface p-5 hover:border-brand">
          <span className="block text-xl font-semibold text-brand-strong underline underline-offset-4">{page.title}</span>
          <span className="mt-2 block text-body">{page.description}</span>
        </Link>
      ))}
    </nav>
  );
}
