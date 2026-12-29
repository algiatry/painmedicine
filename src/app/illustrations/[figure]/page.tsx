import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import figures from "@/generated/illustrations.json";
import { categories, figureImage, figurePath, figureSlugs, guidePath, type Illustration } from "@/lib/illustrations";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";
import { SITE } from "@/lib/site";
import CopyLink from "../CopyLink";
import FigureViewer from "../FigureViewer";

type Props = { params: Promise<{ figure: string }> };
const items = figures as Illustration[];
export const dynamicParams = false;

export function generateStaticParams() {
  return items.map(item => ({ figure: figureSlugs[item.title] }));
}

async function resolveFigure({ params }: Props) {
  const { figure } = await params;
  const item = items.find(entry => figureSlugs[entry.title] === figure);
  if (!item) notFound();
  return item;
}

export async function generateMetadata(props: Props) {
  const item = await resolveFigure(props);
  const title = item.title;
  const description = item.caption.length > 160
    ? item.caption.slice(0, 157).replace(/\s+\S*$/, "") + "…"
    : item.caption;
  const meta = pageMetadata({ path: figurePath(item), title, description });
  const images = [{ url: SITE.url + figureImage(item), alt: title }];
  return {
    ...meta,
    openGraph: { ...meta.openGraph, title, description, images },
    twitter: { card: "summary_large_image" as const, title, description, images },
  };
}

export default async function FigurePage(props: Props) {
  const item = await resolveFigure(props);
  const path = figurePath(item);
  const guide = guidePath(item);
  const related = items.filter(entry => entry.slug === item.slug && entry.title !== item.title);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Illustration library", path: "/illustrations" },
    { name: item.title, path },
  ];
  const graph = jsonLdGraph(breadcrumbList(trail), {
    "@type": "ImageObject",
    "@id": SITE.url + path + "#figure",
    url: SITE.url + path,
    contentUrl: SITE.url + figureImage(item),
    encodingFormat: "image/png",
    name: item.title,
    caption: item.caption,
    description: item.description,
    isPartOf: { "@type": "WebPage", url: SITE.url + guide, name: item.guide },
  });
  const link = "inline-block py-2 font-semibold text-brand-strong underline underline-offset-4";
  return (
    <article className="mx-auto max-w-6xl px-4 py-6 text-body wrap-anywhere sm:px-6 sm:pb-14">
      <JsonLd data={graph} />
      <Breadcrumbs trail={trail} />
      <p className="mt-7 text-sm font-bold uppercase tracking-widest text-brand-strong">{categories[item.hub]}</p>
      <h1 className="mt-2 mb-6 max-w-4xl text-3xl leading-tight font-semibold text-ink sm:text-5xl">{item.title}</h1>
      <figure className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10">
        <FigureViewer item={item} />
        <figcaption className="space-y-4">
          <p className="text-sm font-semibold text-muted">{item.review}</p>
          <p className="text-xl leading-relaxed">{item.caption}</p>
          <div className="flex flex-wrap items-center gap-2">
            <Link href={guide} prefetch={false} className="rounded-md bg-evergreen px-4 py-3 font-semibold text-white hover:underline">
              Read guide →
            </Link>
            <CopyLink path={path} />
          </div>
          <details className="border-t border-line">
            <summary className="cursor-pointer py-3 font-semibold text-brand-strong">Read illustration as text</summary>
            <p>{item.description}</p>
            {item.legend && <p className="mt-3">{item.legend}</p>}
          </details>
          <div className="border-t border-line pt-4">
            <h2 className="text-xl font-semibold text-ink">Source guide</h2>
            <Link href={guide + "#refs-heading"} prefetch={false} className={link}>{item.guide} · References</Link>
            {item.sources.filter(source => source.href !== guide + "#refs-heading").map((source, index) => (
              <div key={index}><a href={source.href} className={link}>{source.label}</a></div>
            ))}
          </div>
        </figcaption>
      </figure>
      <nav aria-label="Explore illustrations" className="mt-8 border-t border-line pt-4">
        {related.length > 0 && <h2 className="text-2xl font-semibold text-ink">More from this guide</h2>}
        {related.map(entry => (
          <div key={entry.title}><Link href={figurePath(entry)} prefetch={false} className={link}>{entry.title}</Link></div>
        ))}
        <Link href="/illustrations" prefetch={false} className={link}>Browse all illustrations →</Link>
      </nav>
    </article>
  );
}
