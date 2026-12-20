import ResearchReading from "@/components/ResearchReading";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ReviewByline, { formatDate } from "@/components/ReviewByline";
import { pageMetadata } from "@/lib/metadata";
import { candidate, digest, observatory } from "@/lib/observatory";
import { aboutFor, jsonLdGraph, medicalWebPage } from "@/lib/schema";
import Explorer from "./Explorer";

const meta = { ...observatory, path: "/" + observatory.slug };
export const metadata = pageMetadata(meta);

export default function ObservatoryPage() {
  const months = Map.groupBy(digest, item => item.date.slice(0, 7));
  const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <article className="wrap-anywhere text-body">
      <JsonLd data={jsonLdGraph(medicalWebPage({ ...meta, about: aboutFor("future-of-pain-medicine", "", true) }))} />
      <Explorer>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ReviewByline referencesHref="#archive" status={meta.status} lastUpdated={meta.lastUpdated} />
          <Link href="/treatments" className="inline-flex min-h-11 items-center font-bold text-brand-strong underline">Explore treatments available today</Link>
        </div>
      </Explorer>
      <div className="mx-auto max-w-6xl space-y-7 px-4 pb-8 sm:px-6">
        <ResearchReading />
        <nav aria-label="Drug research profiles" className="rounded-xl border border-line bg-surface p-5">
          <h2 className="text-2xl font-semibold text-ink">Follow a medicine across studies</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Link prefetch={false} href="/future-of-pain-medicine/vx-993" className="group">
              <span className="font-semibold text-brand-strong underline underline-offset-4">VX-993</span>
              <span className="mt-1 block">How do the surgery and diabetic nerve pain studies differ?</span>
            </Link>
            <Link prefetch={false} href="/future-of-pain-medicine/cebranopadol" className="group">
              <span className="font-semibold text-brand-strong underline underline-offset-4">Cebranopadol</span>
              <span className="mt-1 block">What did two surgical studies report, and what does an FDA application mean?</span>
            </Link>
          </div>
        </nav>
        <section id="archive" className="scroll-mt-28 space-y-3">
          <h2 className="text-2xl font-semibold text-ink">Monthly research archive</h2>
          <p>Selected announcements by publication month. Follow the original report for details and check the tracker for later changes.</p>
          {Array.from(months, ([month, entries]) => (
            <details key={month} className="rounded-xl border border-line bg-surface px-5">
              <summary className="cursor-pointer py-4 font-semibold">{monthLabel.format(new Date(month + "-01"))} ({entries.length})</summary>
              <ul>{entries.map(entry => (
                <li key={entry.name} className="border-t border-line py-3">
                  <time className="block text-sm text-muted" dateTime={entry.date}>{formatDate(entry.date)}</time>
                  <a className="inline-flex min-h-11 items-center text-brand-strong underline" href={candidate(entry.name).source.url} rel="noreferrer">{entry.headline}</a>
                </li>
              ))}</ul>
            </details>
          ))}
        </section>
        <section id="methods" className="space-y-3 rounded-xl border border-line p-5">
          <h2 className="text-2xl font-semibold text-ink">How we check sources</h2>
          <p>We select studies from the treatment tracker. For each comparison we match the treatment and condition to a ClinicalTrials.gov record, then check the phase, status, dates and primary measures. We show actual completion dates only.</p>
          <p>Registry updates can lag behind company news. We date sponsor announcements separately and check FDA documents for approved uses. These selections do not cover every study. Checking sources is separate from independent clinician review.</p>
          <Link className="font-semibold text-brand-strong underline" href="/about">Read our editorial policy</Link>
        </section>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-note p-5">
          <h2 className="text-2xl font-semibold text-ink">Planning a conversation about treatment?</h2>
          <Link href="/pain-toolkit" prefetch={false} className="rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:underline">
            Choose questions for your visit
          </Link>
        </div>
        <Link href="/future-of-pain-medicine/pipeline" className="inline-flex min-h-11 items-center text-brand-strong underline">Full treatment tracker</Link>
      </div>
    </article>
  );
}
