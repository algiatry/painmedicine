import ResearchReading from "@/components/ResearchReading";
import Image from "next/image";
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
      <header className="bg-evergreen text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-[3fr_2fr] items-center gap-x-4 sm:gap-x-8 gap-y-4 px-4 py-8 sm:px-6">
          <div>
            <Link href="/future-of-pain-medicine" className="text-sm underline">Research hub</Link>
            <h1 className="mt-4 text-[clamp(1.65rem,5.4vw,4.5rem)] leading-tight font-bold tracking-tight">
              Pain Research <em className="block text-sunlight not-italic forced-colors:text-[CanvasText]">Observatory</em>
            </h1>
          </div>
          <Image unoptimized src="/clinical/research.webp" alt="" width={760} height={504} loading="eager" className="w-full rounded-md sm:row-span-2" />
          <p className="col-span-full text-lg sm:col-span-1">
            Explore what researchers are studying, how far along it is and what the evidence can tell you.
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl space-y-7 px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ReviewByline status={meta.status} lastUpdated={meta.lastUpdated} />
          <Link href="/treatments" className="inline-flex min-h-11 items-center font-bold text-brand-strong underline">Explore treatments available today</Link>
        </div>
        <ResearchReading />
        <Explorer />
        <section id="archive" className="space-y-3">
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
