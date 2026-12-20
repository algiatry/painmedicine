import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/readingPaths";

export const metadata = pageMetadata({
  path: "/reading-paths",
  title: "Pain Guides by Goal | Where to Start",
  description:
    "Follow three steps to compare treatments, check medicine labels, understand a clinical trial or prepare for a visit with a pain specialist.",
});

export default function ReadingPathsPage() {
  return (
    <article className="mx-auto max-w-[42rem] px-4 py-10 sm:px-6 sm:py-14">
      <header className="editorial-header space-y-4">
        <h1 className="editorial-title">What would you like to learn?</h1>
        <p className="editorial-reading text-body">
          Choose a goal to find three steps. Follow them in order or
          skip straight to the one you need.
        </p>
        <Link href="/search#directory" prefetch={false} className="me-5 inline-flex min-h-11 items-center font-semibold text-brand-strong underline">
          Browse all guides by topic
        </Link>
        <Link href="/pain-relief-by-situation" prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline">
          Start with your situation and choose questions for a visit
        </Link>
      </header>
      <nav aria-label="Reading goals" className="mt-6 grid gap-x-6 rounded-xl border border-line bg-paper px-4 py-2 sm:grid-cols-2">
        {paths.map(({ id, goal }) => (
          <a key={id} href={`#${id}`} className="flex min-h-11 items-center py-2 font-semibold text-brand-strong underline underline-offset-4">
            {goal}
          </a>
        ))}
      </nav>
      {paths.map(({ id, goal, steps }) => (
        <section key={id} aria-labelledby={id} className="mt-10">
          <h2 id={id} tabIndex={-1} className="scroll-mt-24 text-2xl font-bold tracking-tight text-ink">
            {goal}
          </h2>
          <ol className="mt-3 list-decimal ps-6 marker:font-semibold marker:text-brand-strong">
            {steps.map(({ href, label }) => (
              <li key={href} className="border-t border-line">
                <Link href={href} prefetch={false} className="inline-flex min-h-11 items-center py-3 text-brand-strong underline underline-offset-4">
                  {label}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </article>
  );
}
