import { atlasAnchor, regions } from "@/lib/conditionRegions";
import "../handout.css";
import PrintHandout from "../PrintHandout";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import figures from "@/generated/illustrations.json";
import { categories, figureDownload, figureImage, figurePath, figureSlugs, guidePath, learningPath, type Illustration } from "@/lib/illustrations";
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
  const areas = regions.filter(region => item.hub === "conditions" && region.slugs.includes(item.slug));
  const { question, steps, index, related } = learningPath(items, item);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Illustration library", path: "/illustrations" },
    { name: item.title, path },
  ];
  const citation = item.sources
    .filter(({ href }) => href.startsWith("https://"))
    .map(({ label, href }) => ({ "@type": "CreativeWork", name: label, url: href }));
  const graph = jsonLdGraph(breadcrumbList(trail), {
    "@type": "ImageObject",
    "@id": SITE.url + path + "#figure",
    url: SITE.url + path,
    contentUrl: SITE.url + figureImage(item),
    encodingFormat: "image/png",
    name: item.title,
    caption: item.caption,
    ...(citation.length ? { citation } : {}),
    description: item.description,
    isPartOf: { "@type": "WebPage", url: SITE.url + guide, name: item.guide },
  });
  const link = "inline-block py-2 font-semibold text-brand-strong underline underline-offset-4";
  return (
    <article className="figure-sheet mx-auto max-w-6xl px-4 py-6 text-body wrap-anywhere sm:px-6 sm:pb-14">
      <JsonLd data={graph} />
      <Breadcrumbs trail={trail} />
      <p className="paper-only sheet-label">PainMedicine.com · Visit handout</p>
      <p className="no-print mt-7 text-sm font-bold uppercase tracking-widest text-brand-strong">{categories[item.hub]}</p>
      <h1 className="mt-2 mb-6 max-w-4xl text-3xl leading-tight font-semibold text-ink sm:text-5xl">{item.title}</h1>
      <figure className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10">
        <FigureViewer item={item} />
        <figcaption className="space-y-4">
          <p className="sheet-review text-sm font-semibold text-muted">{item.review}</p>
          <p className="sheet-caption text-xl leading-relaxed">{item.caption}</p>
          <div className="no-print flex flex-wrap items-center gap-2">
            <Link href={guide} prefetch={false} className="rounded-md bg-evergreen px-4 py-3 font-semibold text-white hover:underline">
              Read guide →
            </Link>
            <CopyLink path={path} />
          </div>
          <section id="visit-handout" className="no-print scroll-mt-24 border-t border-line pt-4">
            <h2 className="text-xl font-semibold text-ink">Take to your visit</h2>
            <p className="mt-1 text-base text-muted">Print the illustration with its caption and space for notes, or save just the artwork.</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <PrintHandout />
              <a href={figureDownload(item)} download className={link}>Download PNG · 2,400 px</a>
            </div>
          </section>
          <details className="no-print border-t border-line">
            <summary className="cursor-pointer py-3 font-semibold text-brand-strong">Read illustration as text</summary>
            <p>{item.description}</p>
            {item.legend && <p className="mt-3">{item.legend}</p>}
          </details>
          <div className="no-print border-t border-line pt-4">
            <h2 className="text-xl font-semibold text-ink">Source guide</h2>
            <Link href={guide + "#refs-heading"} prefetch={false} className={link}>{item.guide} · References</Link>
            {item.sources.filter(source => source.href !== guide + "#refs-heading").map((source, index) => (
              <div key={index}><a href={source.href} rel="noreferrer" className={link}>{source.label}</a></div>
            ))}
          </div>
        </figcaption>
      </figure>
      <section className="paper-only sheet-notes">
        <h2>Questions for my visit</h2>
        <p>Which parts of this illustration apply to me?</p>
        <div className="writing-line" />
        <p>What should I do next, and when should I follow up?</p>
        <div className="writing-line" />
        <div className="writing-line" />
        <div className="sheet-source">
          <strong>Source guide · {item.guide}</strong>
          <p>{SITE.url}{guide}</p>
        </div>
      </section>
      <nav aria-label="Illustrated learning path" className="mt-10 border-t border-line pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-brand-strong">Learning path · Step {index + 1} of {steps.length}</p>
          <div className="flex gap-5">
            {index > 0 && <Link prefetch={false} className={link} href={figurePath(steps[index - 1])}>← Previous step</Link>}
            {index + 1 < steps.length
              ? <Link prefetch={false} className={link} href={figurePath(steps[index + 1])}>Next step →</Link>
              : <Link prefetch={false} className={link} href={figurePath(steps[0])}>Back to start</Link>}
          </div>
        </div>
        <h2 className="mt-2 mb-5 text-2xl font-semibold text-ink sm:text-3xl">{question}</h2>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
          {steps.map((step, position) => {
            const current = position === index;
            const content = (
              <>
                <Image unoptimized src={figureImage(step)} width={180} height={132} alt=""
                  className="h-20 w-20 rounded-md bg-plate object-contain sm:h-36 sm:w-full" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-brand-strong">
                    Step {position + 1}{current && " · You are here"}
                  </span>
                  <span className="mt-1 block font-serif text-lg leading-snug font-semibold text-ink group-hover:underline">
                    {step.title}
                  </span>
                </span>
              </>
            );
            const card = "flex h-full items-center gap-3 rounded-lg border p-3 sm:flex-col sm:items-start";
            return (
              <li key={step.title} className="min-w-0">
                {current
                  ? <div className={card + " border-brand bg-note"} aria-current="step">{content}</div>
                  : <Link href={figurePath(step)} prefetch={false} className={card + " group border-line hover:border-brand"}>{content}</Link>}
              </li>
            );
          })}
        </ol>
      </nav>
      <nav aria-label="Explore illustrations" className="mt-8 border-t border-line pt-4">
        {related.length > 0 && <h2 className="text-2xl font-semibold text-ink">More from this guide</h2>}
        {related.map(entry => (
          <div key={entry.title}><Link href={figurePath(entry)} prefetch={false} className={link}>{entry.title}</Link></div>
        ))}
        {areas.length > 0 && (
          <div className="mt-4 mb-2">
            <h2 className="text-2xl font-semibold text-ink">Explore the Pain Atlas</h2>
            <div className="flex flex-wrap gap-x-5">
              {areas.map(region => (
                <Link key={region.label} href={`/conditions#${atlasAnchor(region)}`} prefetch={false} className={link}>
                  {region.label} →
                </Link>
              ))}
            </div>
          </div>
        )}
        <Link href="/illustrations" prefetch={false} className={link}>Browse all illustrations →</Link>
      </nav>
    </article>
  );
}
