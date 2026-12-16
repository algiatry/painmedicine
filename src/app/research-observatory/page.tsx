import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ReviewByline from "@/components/ReviewByline";
import { pageMetadata } from "@/lib/metadata";
import { observatory } from "@/lib/observatory";
import { aboutFor, jsonLdGraph, medicalWebPage } from "@/lib/schema";
import { jsonLdGraph, medicalWebPage } from "@/lib/schema";
import Explorer from "./Explorer";

const meta = { ...observatory, path: "/" + observatory.slug };
export const metadata = pageMetadata(meta);

export default function ObservatoryPage() {
  return (
    <article className="wrap-anywhere text-body">
      <JsonLd data={jsonLdGraph(medicalWebPage({ ...meta, about: aboutFor("future-of-pain-medicine", "", true) }))} />
      <JsonLd data={jsonLdGraph(medicalWebPage(meta))} />
      <header className="bg-[#103d3c] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-[3fr_2fr] items-center gap-y-4 px-4 py-8 sm:px-6">
          <div>
            <Link href="/future-of-pain-medicine" className="text-sm underline">Research hub</Link>
            <h1 className="mt-4 text-[clamp(1.65rem,5.4vw,4.5rem)] leading-tight font-bold tracking-tight">
              Pain Research <em className="block text-[#ffd093] forced-colors:text-[CanvasText]">Observatory</em>
            </h1>
          </div>
          <Image src="/research/observatory.svg" alt="" width={480} height={310} loading="eager" className="sm:row-span-2" />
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
        <Explorer />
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
