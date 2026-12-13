import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { TREATMENT_COMPARISON } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/reading-paths",
  title: "Pain Guides by Goal | Where to Start",
  description:
    "Choose a short reading path to understand pain, explore daily routines, compare treatments or prepare for a first visit with a pain specialist.",
});

const paths = [
  {
    id: "understand",
    goal: "Understand how pain works",
    steps: [
      { href: "/understanding-pain/how-pain-works", label: "How the body processes pain" },
      { href: "/understanding-pain/types-of-pain", label: "Learn the names for different types of pain" },
      { href: "/understanding-pain/measuring-pain", label: "Find words to describe your pain" },
    ],
  },
  {
    id: "daily-life",
    goal: "Explore pain in daily life",
    steps: [
      { href: "/understanding-pain/pain-and-sleep", label: "Explore the link between sleep and pain" },
      { href: "/understanding-pain/pain-and-emotion", label: "Read about pain and emotions" },
      { href: "/treatments/pacing-for-pain", label: "Learn what pacing means for daily activities" },
    ],
  },
  {
    id: "options",
    goal: "Weigh treatment options",
    steps: [
      { href: "/treatments", label: "Get an overview of pain treatments" },
      TREATMENT_COMPARISON,
      { href: "/find-help#questions", label: "Choose questions to ask a clinician" },
    ],
  },
  {
    id: "visit",
    goal: "Prepare for a first visit",
    steps: [
      { href: "/find-help", label: "Find a qualified pain specialist" },
      { href: "/what-is-pain-medicine/your-first-visit", label: "See what happens at a first appointment" },
      { href: "/visit-checklist", label: "Print a checklist to take with you" },
    ],
  },
] as const;

export default function ReadingPathsPage() {
  return (
    <article className="mx-auto max-w-[42rem] px-4 py-10 sm:px-6 sm:py-14">
      <header className="editorial-header space-y-4">
        <h1 className="editorial-title">What would you like to learn?</h1>
        <p className="editorial-reading text-body">
          Choose a goal to find three suggested guides. Read them in order or
          skip straight to the one you need.
        </p>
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
