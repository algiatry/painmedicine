"use client";

import Link from "next/link";
export default function PageError({ retry }: { retry: () => void }) {
  return (
    <section className="editorial-shell space-y-5" role="alert">
      <h1 className="editorial-title">This page couldn’t load</h1>
      <p className="editorial-reading">You can try again or return to the homepage to find another guide.</p>
      <div className="flex flex-wrap items-center gap-x-6 font-semibold text-brand-strong">
        <button type="button" onClick={retry} className="min-h-11 rounded-md border border-brand px-4">
          Try again
        </button>
        <Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4">Go to the homepage</Link>
      </div>
    </section>
  );
}
