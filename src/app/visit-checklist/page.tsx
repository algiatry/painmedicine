import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { VISIT_ITEMS, VISIT_QUESTIONS } from "@/lib/visit-questions";
import ConversionTracker from "@/components/ConversionTracker";
import PrintButton from "@/components/PrintButton";
import styles from "./checklist.module.css";

export const metadata = pageMetadata({
  title: "First Pain Visit Checklist and Questions",
  description:
    "Prepare for your first pain appointment with a printable one-page checklist, five questions to ask your clinician and room for notes.",
  path: "/visit-checklist",
});

export default function VisitChecklist() {
  return (
    <article className={`${styles.sheet} mx-auto max-w-[42rem] px-4 py-10 text-body sm:px-6 sm:py-14`}>
      <header className="editorial-header space-y-4">
        <p className="hidden print:block">PainMedicine.com/visit-checklist</p>
        <h1 className="editorial-title">Your first pain visit checklist</h1>
        <div className="no-print space-y-4">
          <p>
            Check off what you have ready. Pick the questions that matter to you
            and use the space on the printed sheet for notes.
          </p>
          <PrintButton />
          <ConversionTracker checklist />
          <p>Want to track the week before your visit? <Link className="text-brand-strong underline" href="/pain-diary">Print a pain diary</Link> or a <Link className="text-brand-strong underline" href="/headache-diary">headache diary</Link>.</p>
          <noscript>Use your browser’s Print command to print or save this sheet.</noscript>
          <p className="text-sm text-subtle">
            Your checkmarks stay in this browser. Print or save a copy to keep them.
          </p>
        </div>
        <p className="hidden print:block">Appointment date and time __________________________________</p>
      </header>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-ink">What to bring</h2>
        <ul className="mt-3 divide-y divide-faint">
          {VISIT_ITEMS.map((item) => (
            <li key={item}>
              <label className="flex min-h-11 cursor-pointer items-start gap-3 py-3">
                <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-brand-strong" />
                {item}
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-ink">Questions to ask</h2>
        <ol className="mt-4 list-decimal space-y-4 ps-6 marker:font-semibold marker:text-brand-strong">
          {VISIT_QUESTIONS.map((question) => (
            <li className="ps-2" key={question}>{question}</li>
          ))}
        </ol>
      </section>

      <section className="hidden print:block">
        <h2>My questions and next steps</h2>
        <div className={styles.lines} aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => <div key={i} />)}
        </div>
      </section>

      <p className="mt-8 border-t border-faint pt-4 text-sm text-subtle">
        For appointment preparation only. See the{" "}
        <Link href="/what-is-pain-medicine/your-first-visit" className="text-brand-strong underline underline-offset-4">
          first visit guide
        </Link>{" "}
        for sources and review status, and{" "}
        <Link href="/find-help#questions" className="text-brand-strong underline underline-offset-4">
          Find Help
        </Link>{" "}
        for more about choosing a clinician.
      </p>
    </article>
  );
}
