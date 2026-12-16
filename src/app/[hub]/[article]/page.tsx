import "./reader.css";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import PatientNextSteps from "@/components/PatientNextSteps";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ReviewByline from "@/components/ReviewByline";
import {
  aboutFor,
  breadcrumbList,
  faqPage,
  jsonLdGraph,
  medicalWebPage,
} from "@/lib/schema";
import { pipelineDataset } from "@/components/future/PipelineTracker";
import { getHub } from "@/lib/hubs";
import { ALL_ARTICLES, getArticle } from "@/lib/articles";
import { ARTICLE_BODIES } from "@/components/bodies";
import { SITE, TREATMENT_COMPARISON, correctionHref } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import ArticleEmblem from "@/components/ArticleEmblem";
import ArticleToc from "@/components/ArticleToc";
import GuideReader from "@/components/GuideReader";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_ARTICLES.map((a) => ({ hub: a.hub, article: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hub: string; article: string }>;
}): Promise<Metadata> {
  const { hub, article } = await params;
  const a = getArticle(hub, article);
  if (!a) return {};
  return pageMetadata({
    title: a.seoTitle ?? a.title,
    description: a.description,
    path: `/${a.hub}/${a.slug}`,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ hub: string; article: string }>;
}) {
  const { hub, article } = await params;
  const a = getArticle(hub, article);
  if (!a) notFound();

  const parentHub = getHub(a.hub);
  const parentTitle = parentHub?.title ?? "Understanding pain";
  const Body = ARTICLE_BODIES[a.slug];
  const articlePath = `/${a.hub}/${a.slug}`;
  const correction = correctionHref(articlePath);
  const engagementArticle =
    a.slug === "interventional-procedures" || a.slug === "pipeline"
      ? a.slug
      : undefined;

  const relatedGroups = [
    { labels: ["understanding-pain"], title: "How pain works" },
    { labels: ["treatments"], title: "Treatment options" },
    { labels: ["future-of-pain-medicine", "research-observatory"], title: "Research in progress" },
    { labels: ["conditions"], title: "Related conditions" },
    { labels: ["what-is-pain-medicine", "glossary", "find-help"], title: "More guides" },
  ];
  const knownSections = relatedGroups.flatMap(({ labels }) => labels);
  const questions = a.faqs.map(({ question }, index) => ({
    question,
    id: `guide-question-${index + 1}`,
  }));
  // Lead with the existing warning-sign question without reordering the FAQ itself.
  const shortcuts = questions.slice(0, 3);
  const priority = shortcuts.findIndex(({ question }) => question === "How do I know if my back pain is serious?");
  if (priority > 0) {
    shortcuts.unshift(...shortcuts.splice(priority, 1));
  }

  const trail = breadcrumbTrail({ segments: [a.hub, a.slug], currentLabel: a.title });

  return (
    <article data-toc-root className="clinical-guide pb-14">
      <JsonLd
        data={jsonLdGraph(
          medicalWebPage({
            title: a.title,
            description: a.description,
            path: articlePath,
            lastUpdated: a.lastUpdated,
            publishedAt: a.publishedAt,
            review: a.review,
            status: a.status,
            about: aboutFor(a.hub, a.title),
            citations: a.references,
            breadcrumb: true,
          }),
          breadcrumbList(trail),
          // Same array the visible FAQ section below maps over.
          a.faqs.length > 0 && faqPage(articlePath, a.faqs),
          a.hub === "future-of-pain-medicine" && a.slug === "pipeline" && pipelineDataset(),
        )}
      />

      <GuideReader key={articlePath} engagementArticle={engagementArticle} />
      <header className="border-b border-line">
        <div className="guide-hero">
          <div className="mx-auto grid max-w-6xl items-center gap-3 px-4 py-5 sm:px-6 lg:grid-cols-[3fr_2fr] lg:py-7">
            <div className="min-w-0">
              <Breadcrumbs trail={trail} />
              <h1 className="editorial-title my-3">{a.title}</h1>
              <span className="guide-estimate block min-h-6 text-base font-medium" />
            </div>
            <div aria-hidden="true" className="guide-landscape no-print" />
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            {hub === "conditions" && (
              <aside
                aria-label="Red flags: when to seek urgent care"
                className="rounded-md border border-caution-line border-s-4 border-s-caution-ink bg-caution px-4 py-4 sm:px-5 text-sm text-caution-ink"
              >
                <p className="font-semibold">Red flags: when to seek urgent care</p>
                <p className="mt-1 leading-relaxed">
                  Seek immediate medical evaluation for sudden severe pain, new
                  weakness or numbness in a limb, loss of bowel or bladder control,
                  fever with back or neck pain, or pain after major trauma.
                </p>
              </aside>
            )}
            <div className={hub === "conditions" ? "" : "lg:col-span-2"}>
              <ReviewByline
                status={a.status}
                review={a.review}
                lastUpdated={a.lastUpdated}
                hub={a.hub}
                referencesHref="#refs-heading"
              />
              {a.references.length > 0 && (
                <a href="#refs-heading" className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4">
                  {a.references.length} {a.references.length === 1 ? "reference" : "references"}
                </a>
              )}
            </div>
          </div>
          {a.slug === "your-first-visit" && (
            <Link href="/visit-checklist" className="no-print inline-flex min-h-11 items-center text-brand-strong underline underline-offset-4">
              Printable first visit checklist
            </Link>
          )}
          {shortcuts.length > 0 && (
            <nav aria-label="Quick questions" className="no-print mt-3 grid gap-2 md:grid-cols-3 md:gap-4">
              {shortcuts.map(({ question, id }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-edge bg-surface px-4 py-3 font-semibold text-brand-strong shadow-sm hover:border-brand hover:underline sm:text-lg"
                >
                  {question}
                  <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-note">↓</span>
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <div className="guide-layout mx-auto grid max-w-6xl gap-5 px-4 pt-5 sm:px-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12 lg:pt-10">
        <aside className="no-print hidden lg:block">
          <ArticleToc variant="rail" engagementArticle={engagementArticle} />
        </aside>
        <div className="mx-auto min-w-0 w-full max-w-[var(--editorial-measure)]">
          <p className="editorial-reading text-body">{a.answer}</p>
          {(hub === "conditions" || hub === "treatments") && (
            <p className="mt-6">
              <Link href="/what-is-pain-medicine/your-first-visit" className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4">
                What to ask your clinician
              </Link>
            </p>
          )}

          <PatientNextSteps path={articlePath} />

          {Body && (
            <div className="guide-copy editorial-reading mt-6 sm:mt-10">
              <Body />
            </div>
          )}

          {hub === "conditions" && (
            <section
              aria-labelledby="appointment-heading"
              className="mt-12 max-w-[65ch] rounded-xl border border-line bg-paper/70 px-5 py-5"
            >
              <h2
                id="appointment-heading"
                className="text-xl font-bold tracking-tight text-ink"
              >
                What an appointment looks like
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                A pain-medicine evaluation typically starts with a focused history
                of how your symptoms began, what makes them better or worse, a
                targeted physical exam, and a review of prior imaging or treatments.{" "}
                <Link
                  href="/what-is-pain-medicine/your-first-visit"
                  className="font-semibold text-brand hover:underline"
                >
                  Read what to expect at your first visit →
                </Link>
              </p>
            </section>
          )}

          <section
            aria-labelledby="faq-heading"
            className="mt-14 border-t border-line pt-10"
          >
            <h2
              id="faq-heading"
              className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink"
            >
              Frequently asked questions
            </h2>
            <dl className="editorial-reading mt-6 space-y-6">
              {a.faqs.map((f, index) => (
                <div key={f.question} id={questions[index].id} tabIndex={-1}>
                  <dt className="font-semibold text-ink">{f.question}</dt>
                  <dd className="mt-2 text-body">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="refs-heading" className="mt-12 rounded-2xl border border-note-line bg-note p-4 sm:p-6">
            <h2
              id="refs-heading"
              className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink"
            >
              References
            </h2>
            <details open className="mt-3 border-y border-line">
              <summary className="min-h-11 cursor-pointer py-2.5 font-semibold text-brand-strong">
                Source list ({a.references.length})
              </summary>
              <ol role="list" className="editorial-reading divide-y divide-line border-t border-line">
                {a.references.map((ref, i) => (
                  <li key={ref.url} className="flex gap-3 py-3">
                    <span aria-hidden="true" className="w-7 shrink-0 text-subtle tabular-nums">{i + 1}.</span>
                    <span className="min-w-0 wrap-anywhere">
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
                      >
                        {ref.title}
                      </a>
                      <span className="text-subtle"> – {ref.source}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </details>
          </section>

          {a.related.length > 0 && (
            <section aria-labelledby="related-heading" className="mt-12">
              <h2
                id="related-heading"
                className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink"
              >
                Related guides
              </h2>
              {parentHub && !a.related.some(({ href }) => href === `/${a.hub}`) && (
                <Link
                  href={`/${a.hub}`}
                  className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4"
                >
                  Back to {parentTitle}
                </Link>
              )}
              {relatedGroups.map(({ labels, title }) => {
                const items = a.related.filter(({ href }) => {
                  const section = href.split("/")[1];
                  return labels.includes(section) || (title === "More guides" && !knownSections.includes(section));
                });
                if (!items.length) return null;
                return (
                  <div key={title} className="mt-6">
                    <h3 className="mb-1 text-xl font-semibold text-ink">{title}</h3>
                    <ul role="list">
                      {items.map((r) => (
                        <li key={r.href}>
                          <Link
                            href={r.href}
                            className="group flex gap-3 rounded-xl py-4 transition-colors hover:bg-paper focus-visible:bg-paper sm:gap-4 sm:px-3"
                          >
                            <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-lg bg-plate">
                              <ArticleEmblem
                                slug={r.href.split("/").filter(Boolean).pop() ?? ""}
                                className="size-7"
                              />
                            </span>
                            <span className="flex min-w-0 flex-col gap-1 wrap-anywhere">
                              <span className="font-semibold text-ink group-hover:text-brand">
                                {r.title}
                              </span>
                              <span className="text-base leading-relaxed text-muted">{r.blurb}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </section>
          )}

          {(hub === "conditions" || hub === "treatments") && (
            <nav aria-label="Help with pain medicine" className="mt-8 flex flex-wrap gap-x-5 border-t border-line">
              {articlePath !== TREATMENT_COMPARISON.href &&
                !a.related.some(({ href }) => href === TREATMENT_COMPARISON.href) && (
                  <Link href={TREATMENT_COMPARISON.href} className="inline-flex min-h-11 items-center text-brand-strong underline underline-offset-4">
                    {TREATMENT_COMPARISON.label}
                  </Link>
                )}
              <Link href="/find-help" className="inline-flex min-h-11 items-center text-brand-strong underline underline-offset-4">Find a pain specialist</Link>
              <Link href="/glossary" className="inline-flex min-h-11 items-center text-brand-strong underline underline-offset-4">Look up a pain term</Link>
            </nav>
          )}

          <nav aria-label="After reading" className="mt-10 flex flex-wrap items-center justify-between gap-x-4 rounded-2xl bg-paper p-4 font-semibold text-brand-strong underline underline-offset-4">
            <a href="#main-content" className="py-2">Back to top ↑</a>
            <Link href="/visit-checklist" prefetch={false} className="py-2">Prepare for a visit</Link>
            <Link href="/pain-toolkit" prefetch={false} className="py-2">Pain Toolkit</Link>
          </nav>
          <p className="mt-12 border-t border-line pt-6 text-sm text-subtle">
            This page is educational and is not a substitute for professional
            medical advice. Talk with a qualified clinician about your own
            situation. {SITE.shortName} does not provide treatment or dosing
            guidance.
            {" "}Spotted something inaccurate or out of date?{" "}
            <a href={correction} className="font-medium text-brand-strong underline underline-offset-2">
              {SITE.editorialEmail ? "Email a correction" : "Report a correction on GitHub"}
            </a>
            .{!SITE.editorialEmail && " GitHub reports are public. Leave out personal and medical details."}
          </p>
        </div>
      </div>
    </article>
  );
}
