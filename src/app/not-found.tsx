import type { Metadata } from "next";
import Link from "next/link";
import SearchForm from "@/components/SearchForm";

export const metadata: Metadata = {
  title: { absolute: "Page not found | PainMedicine.com" },
  robots: { index: false },
};

// Ranked by distinct referring pages in the rendered site, excluding self-links.
const guides = [
  ["/what-is-pain-medicine/your-first-visit", "Your first visit"],
  ["/treatments/comparing-your-options", "Comparing your options"],
  ["/treatments/medications-for-pain", "Medications for pain"],
  ["/understanding-pain/how-pain-works", "How pain works"],
  ["/treatments/physical-and-behavioral-therapies", "Physical & behavioral therapies"],
  ["/understanding-pain/types-of-pain", "The three types of pain"],
] as const;

const link = "inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4";

export default function NotFound() {
  return (
    <section className="editorial-shell space-y-5">
      <h1 className="editorial-title">We couldn’t find that page</h1>
      <p className="editorial-reading">
        The link may have changed. You can search for a symptom, condition or treatment.
      </p>
      <div className="max-w-2xl">
        <SearchForm />
      </div>
      <nav aria-label="Browse the site" className="flex flex-wrap gap-x-6">
        <Link className={link} href="/conditions">Conditions</Link>
        <Link className={link} href="/treatments">Treatments</Link>
        <Link className={link} href="/glossary">Glossary</Link>
        <Link className={link} href="/">Homepage</Link>
      </nav>
      <nav aria-labelledby="guide-heading" className="border-t border-line pt-5">
        <h2 id="guide-heading" className="text-2xl font-bold text-ink">Common starting points</h2>
        <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
          {guides.map(([href, title]) => (
            <li key={href}><Link className={link} href={href}>{title}</Link></li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
