import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/readingPaths";

export const metadata = pageMetadata({
  path: "/reading-paths",
  title: "Pain Guides by Goal | Where to Start",
  description:
    "Choose a short reading path to understand pain, explore daily routines, compare treatments or prepare for a first visit with a pain specialist.",
});

export default function ReadingPathsPage() {
  return (
    <article className="mx-auto max-w-[42rem] px-4 py-10 sm:px-6 sm:py-14">
      <header className="editorial-header space-y-4">
        <h1 className="editorial-title">What would you like to learn?</h1>
        <p className="editorial-reading text-body">
          Choose a goal to find three suggested guides. Read them in order or
          skip straight to the one you need.
        </p>
        <Link href="/pain-relief-by-situation" prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline">
          Start with your situation and choose questions for a visit
        </Link>
      </header>
      <nav aria-label="Reading goals" className="mt-6 rounded-md border border-line bg-paper px-4 py-2">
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
