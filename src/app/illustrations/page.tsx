import ArticleEmblem from "@/components/ArticleEmblem";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
import { collections, guideAnchor, guidePath, type Illustration } from "@/lib/illustrations";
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
      <header className="mt-4 grid items-center gap-x-4 rounded-t-3xl bg-evergreen p-5 text-white sm:grid-cols-[2fr_1fr] sm:p-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-seafoam">Medical illustration library</p>
          <h1 className="my-3 text-[clamp(2.4rem,5vw,4.25rem)] leading-tight font-semibold tracking-tight">
            Pain, <em className="text-sunlight">illustrated</em>
          </h1>
          <p className="text-lg">Explore {items.length} illustrations from {guides.length} patient guides. Choose a collection or find a diagram by body area.</p>
        </div>
        <Image unoptimized src="/clinical/neuron.webp" alt="" width={762} height={506} className="hidden w-full rounded-md sm:block" />
      </header>
      <div className="flex flex-wrap items-center justify-between gap-x-4 rounded-b-2xl bg-note px-5 py-3 text-base text-note-ink sm:px-8">
        <span>Educational illustrations · See each guide for its review status.</span>
        <Link prefetch={false} href="/conditions" className="py-2 font-semibold underline">Explore the Pain Atlas →</Link>
      </div>
      <Gallery items={items} covers={collections.map(({ titles }) => {
        const first = items.find((item) => item.title === titles[0])!;
        return <ArticleEmblem key={first.title} slug={first.slug} className="size-12" />;
      })} />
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
