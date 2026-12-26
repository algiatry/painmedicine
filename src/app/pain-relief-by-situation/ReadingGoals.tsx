import Link from "next/link";
import { paths } from "@/lib/readingPaths";

/** Three-step reading paths. Section ids are public anchors, kept from the retired /reading-paths page. */
export default function ReadingGoals() {
  return (
    <section aria-labelledby="goals" className="mt-12">
      <h2 id="goals" tabIndex={-1} className="scroll-mt-28 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
        Or start with a goal
      </h2>
      <p className="mt-2">Follow the three steps in order or skip straight to the one you need.</p>
      <div className="mt-5 grid gap-x-8 gap-y-7 md:grid-cols-2">
        {paths.map(({ id, goal, steps }) => (
          <section key={id} aria-labelledby={id}>
            <h3 id={id} tabIndex={-1} className="scroll-mt-28 text-xl font-semibold text-ink">{goal}</h3>
            <ol className="mt-2 list-decimal ps-6 marker:font-semibold marker:text-brand-strong">
              {steps.map(({ href, label }) => (
                <li key={href} className="border-t border-line">
                  <Link href={href} prefetch={false} className="inline-flex min-h-11 items-center py-2 text-brand-strong underline underline-offset-4">
                    {label}
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <Link href="/search#directory" prefetch={false} className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4">
        Browse all guides by topic
      </Link>
    </section>
  );
}
