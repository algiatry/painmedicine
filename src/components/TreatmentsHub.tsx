import figures from "@/generated/illustrations.json";
import { readingLinks } from "@/lib/treatmentReading";
import { reviewLabel } from "@/lib/search";
import Link from "next/link";
import type { Hub } from "@/lib/hubs";
import { TREATMENT_ARTICLES } from "@/lib/treatments";
import ReviewByline from "./ReviewByline";
import ReadingControls from "./ReadingControls";
import TreatmentExplorer from "./TreatmentExplorer";

export default function TreatmentsHub({ hub }: { hub: Hub }) {
  const guides = hub.planned.flatMap(({ title, blurb, href }) => {
    if (!href) return [];
    const slug = href.split("/").pop()!;
    const article = TREATMENT_ARTICLES.find((a) => a.slug === slug);
    if (!article) throw new Error("Missing treatment guide " + slug);
    const questions = article.faqs.map((faq) => faq.question);
    return [{
      title, href, slug, blurb, questions,
      reading: readingLinks(slug, questions),
      review: reviewLabel(article),
    }];
  }).sort((a, b) => a.title.localeCompare(b.title, "en"));

  return (
    <article className="treatment-hub mx-auto max-w-6xl px-4 py-6 text-[length:var(--editorial-reading-size)] text-body sm:px-6 sm:pb-14">
      <nav aria-label="Breadcrumb" className="text-sm text-subtle">
        <Link prefetch={false} href="/" className="underline underline-offset-2">Home</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{hub.title}</span>
      </nav>
      <TreatmentExplorer illustrated={figures.filter(f => f.hub === "treatments").map(f => f.slug)} guides={guides}>
        <ReviewByline status={hub.status} review={hub.review} lastUpdated={hub.lastUpdated} hub={hub.slug} />
        <ReadingControls />
      </TreatmentExplorer>
      <section className="editorial-reading space-y-4">
        <h2 className="text-3xl font-semibold text-ink">About these guides</h2>
        {hub.intro.map((text) => <p key={text}>{text}</p>)}
        <Link prefetch={false} href="/visit-checklist" className="block text-brand-strong underline">Open the visit checklist</Link>
        <Link prefetch={false} href="/about" className="text-brand-strong underline">Read our editorial policy</Link>
      </section>
    </article>
  );
}
