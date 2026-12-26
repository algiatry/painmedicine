import Link from "next/link";
import ConversionTracker from "@/components/ConversionTracker";
import PrintButton from "@/components/PrintButton";
import { pageMetadata } from "@/lib/metadata";
import styles from "./diary.module.css";

export const metadata = pageMetadata({
  title: "Printable Pain Diary With a 0–10 Scale for 7 Days",
  description: "Print a one-page weekly pain diary or save a blank PDF. Track pain intensity, activity and sleep, then bring a question to your next appointment.",
  path: "/pain-diary",
});

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function PainDiary() {
  return (
    <article className={`${styles.sheet} mx-auto max-w-3xl space-y-6 px-4 py-10 text-body sm:px-6`}>
      <header className="space-y-4">
        <h1 className="editorial-title">My weekly pain diary</h1>
        <div className="no-print space-y-3">
          <p>Print a blank copy to fill in by hand. You can also choose “Save as PDF” in the print dialog. Keep completed copies somewhere private.</p>
          <PrintButton />
          <ConversionTracker diary="pain" />
          <noscript>Use your browser’s Print command to print or save this sheet.</noscript>
          <p>Tracking headaches? <Link className={link} href="/headache-diary">Print a headache diary</Link>.</p>
          <p>Prefer to type? <Link className={link} href="/pain-toolkit#journal">Open the temporary pain journal</Link>.</p>
        </div>
        <p>Pick an activity you want to follow this week. Each day, rate your pain during that activity. Write down what you could do and how you slept.</p>
        <p><strong>Example</strong> · Monday, 8 am · 5/10 · My knee ached on the stairs. I paused once. I slept six hours.</p>
      </header>

      <section aria-labelledby="scale">
        <h2 className="text-xl font-bold" id="scale">Pain intensity</h2>
        <ol start={0} className="my-2 grid grid-cols-11 text-center font-bold">
          {Array.from({ length: 11 }, (_, n) => <li key={n} className="border-y border-l border-current py-1 last:border-r">{n}</li>)}
        </ol>
        <p className="flex justify-between gap-4 text-sm"><span>0 · No pain</span><span className="text-right">10 · Worst pain I can imagine</span></p>
      </section>

      <table className="w-full table-fixed border-collapse text-sm sm:text-base">
        <caption className="sr-only">Seven daily pain ratings and notes</caption>
        <thead>
          <tr>
            <th scope="col" className="w-1/4">Date and time</th>
            <th scope="col" className="w-1/5">Pain (0–10)</th>
            <th scope="col">Where it hurt, activity and sleep</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 7 }, (_, i) => (
            <tr key={i}><th scope="row">Day {i + 1}</th><td /><td /></tr>
          ))}
        </tbody>
      </table>
      <h2 className="border-b border-current pb-12 text-lg font-bold">What would I like to ask at my visit?</h2>
      <p className="no-print">
        See <Link className={link} href="/understanding-pain/measuring-pain">how to use the pain scale</Link> for examples and sources.
        You can also <Link className={link} href="/visit-checklist">print a first visit checklist</Link>.
      </p>
      <p className="hidden print:block">PainMedicine.com/pain-diary · For personal notes</p>
    </article>
  );
}
