import Link from "next/link";

export default function NotFound() {
  return (
    <section className="editorial-shell space-y-5">
      <h1 className="editorial-title">We couldn’t find that page</h1>
      <p className="editorial-reading">
        The link may have changed. You can search for a symptom, condition or treatment.
      </p>
      <nav aria-label="Find a guide" className="flex flex-wrap gap-x-6 font-semibold text-brand-strong underline underline-offset-4">
        <Link className="inline-flex min-h-11 items-center" href="/search">Search guides</Link>
        <Link className="inline-flex min-h-11 items-center" href="/">Go to the homepage</Link>
      </nav>
    </section>
  );
}
