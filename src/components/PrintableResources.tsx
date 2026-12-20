import Link from "next/link";

const sheets = [
  ["/pain-diary", "Weekly pain diary", "Compare pain during the same activity and note how you slept."],
  ["/headache-diary", "Headache diary", "Count headache days and days you took medicine for relief."],
  ["/visit-checklist", "First visit checklist", "Gather records and choose questions for your appointment."],
] as const;

export default function PrintableResources() {
  return (
    <nav aria-labelledby="printable-title" id="printables" className="no-print scroll-mt-28 border-t border-line py-6">
      <h2 id="printable-title" className="text-2xl font-semibold text-ink">Printable diaries and checklist</h2>
      <p className="mt-1 text-body">Print a blank sheet or save it as a PDF from your browser.</p>
      <ul className="mt-4 grid gap-3 md:grid-cols-3">
        {sheets.map(([href, title, detail]) => (
          <li key={href}>
            <Link href={href} prefetch={false} className="block h-full rounded-xl border border-line bg-surface p-4 hover:border-brand">
              <span className="font-semibold text-brand-strong underline underline-offset-4">{title} <span aria-hidden="true">→</span></span>
              <span className="mt-2 block text-body">{detail}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
