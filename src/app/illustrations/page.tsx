import ClinicalBanner from "@/components/ClinicalBanner";

import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
import { figurePath, guideAnchor, guidePath, type Illustration } from "@/lib/illustrations";
import figures from "@/generated/illustrations.json";
import Gallery from "./Gallery";

export const metadata = pageMetadata({
  path: "/illustrations",
  title: "Pain Illustrated | Medical Illustration Library",
  description: "Explore illustrated guides to pain, nerves, treatments and research. Enlarge diagrams, read descriptions and choose figures to discuss at a visit.",
});

export default function IllustrationsPage() {
  const items = figures as Illustration[];
  const guides = [...new Map(items.map((item) => [guidePath(item), item]))]
    .sort((a, b) => a[1].guide.localeCompare(b[1].guide, "en"));
  return (
    <article className="mx-auto max-w-6xl px-4 py-6 text-body sm:px-6 sm:pb-14">
      <Breadcrumbs trail={breadcrumbTrail({ segments: ["illustrations"], currentLabel: "Illustration library" })} />
      <div className="mt-4">
        <ClinicalBanner compact art="neuron" label="Visual reference" title="Illustration library">
          {items.length} diagrams from {guides.length} guides
        </ClinicalBanner>
      </div>
      <Gallery items={items} />
      <div className="flex flex-wrap items-center justify-between gap-x-4 rounded-b-2xl bg-note px-5 py-3 text-base text-note-ink sm:px-8">
        <span>Educational illustrations · See each guide for its review status.</span>
        <Link prefetch={false} href="/conditions" className="py-2 font-semibold underline">Explore the Pain Atlas →</Link>
      </div>
      <details className="my-6 rounded-xl border border-line bg-surface p-4">
        <summary className="cursor-pointer py-2 font-semibold text-brand-strong">All {items.length} illustrations A–Z</summary>
        <ul className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...items].sort((a, b) => a.title.localeCompare(b.title, "en")).map(item => (
            <li key={item.title}>
              <Link href={figurePath(item)} prefetch={false} className="block min-h-11 py-2 text-brand-strong underline">
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </details>
      <details className="my-6 rounded-xl border border-line bg-surface p-4">
        <summary className="cursor-pointer py-2 font-semibold text-brand-strong">All {guides.length} illustrated guides A–Z</summary>
        <ul className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map(([href, item]) => (
            <li key={href} id={guideAnchor(item.slug)} className="scroll-mt-24"><Link href={href} prefetch={false} className="block min-h-11 py-2 text-brand-strong underline">{item.guide}</Link></li>
          ))}
        </ul>
      </details>
    </article>
  );
}
