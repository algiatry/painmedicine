import Link from "next/link";
import ConversionTracker from "@/components/ConversionTracker";
import PrintButton from "@/components/PrintButton";
import { pageMetadata } from "@/lib/metadata";
import styles from "../pain-diary/diary.module.css";

export const metadata = pageMetadata({
  title: "Printable Headache Diary for Migraine and Other Headaches",
  description: "Print a weekly headache diary or save a blank PDF. Record symptoms, duration, headache days and medicine use to discuss with your clinician.",
  path: "/headache-diary",
});

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function HeadacheDiary() {
  return (
    <article className={`${styles.sheet} mx-auto max-w-3xl space-y-6 px-4 py-10 text-body sm:px-6`}>
      <header className="space-y-4">
        <h1 className="editorial-title">My weekly headache diary</h1>
        <div className="no-print space-y-3">
          <p>Print one sheet per week to fill in by hand. You can also save a blank PDF from the print dialog. Keep completed sheets private.</p>
          <PrintButton />
          <ConversionTracker diary="headache" />
          <noscript>Use your browser’s Print command to print or save this sheet.</noscript>
          <p>Read about <Link className={link} href="/conditions/migraine#diagnosis">emergency headache symptoms</Link> before tracking a new or unusual headache.</p>
        </div>
        <p>Write the date each day, even on days without a headache. Record when pain started and ended, what it felt like and what you missed. Include symptoms such as nausea or sensitivity to light.</p>
        <p><strong>Example</strong> · Monday, 2–6 pm · Throbbing on one side, nausea, left work early · Took my usual attack medicine at 2 pm. Pain eased by 4 pm.</p>
      </header>
      <table className="w-full table-fixed border-collapse text-sm sm:text-base">
        <caption className="sr-only">Seven days of headaches, symptoms and medication use</caption>
        <thead>
          <tr>
            <th scope="col" className="w-1/4">Date and times</th>
            <th scope="col">Symptoms and impact on my day</th>
            <th scope="col">Medicine for relief, time and effect</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 7 }, (_, i) => (
            <tr key={i}><th scope="row">Day {i + 1}</th><td /><td /></tr>
          ))}
        </tbody>
      </table>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">My week</h2>
        <p>Days with headache ____ / 7 · Days I took medicine for headache relief ____ / 7</p>
        <p>Count each date once in each total, even if you had several headaches or took more than one dose that day. Leave daily preventive medicines out of the relief count.</p>
      </section>
      <p className="no-print">Bring the diary and your medicine list to your visit. <Link className={link} href="/conditions/migraine#visit-questions">Choose migraine questions</Link> or read about <Link className={link} href="/conditions/tension-and-cluster-headache#overuse">medication overuse headache</Link>.</p>
      <p className="hidden print:block">PainMedicine.com/headache-diary · For personal notes</p>
    </article>
  );
}
