import { figurePath, figureImage } from "@/lib/illustrations";
import figures from "@/generated/illustrations.json";
import { CONDITION_ARTICLES } from "@/lib/conditions";
import { reviewLabel } from "@/lib/search";
import { atlasFigures } from "./AtlasFigures";
import UrgentNotice from "./UrgentNotice";
import Link from "next/link";
import Image from "next/image";
import type { Hub } from "@/lib/hubs";
import ConditionExplorer from "./ConditionExplorer";
import ReviewByline from "./ReviewByline";

const steps = [
  ["/find-help#red-flags", "Warning signs when choosing a pain clinic"],
  ["/treatments/comparing-your-options", "Compare treatment options"],
  ["/treatments/physical-and-behavioral-therapies", "Explore physical therapy and movement"],
  ["/treatments/medications-for-pain", "Understand pain medicines"],
  ["/visit-checklist", "Prepare for a visit"],
];

const learning = [
  ["neuron", "/understanding-pain/how-pain-works", "How pain works", "Follow a pain signal from the body to the brain."],
  ["pathway", "/understanding-pain/pain-and-sleep", "Pain and sleep", "Explore the connection between rest and pain."],
  ["therapy", "/treatments", "Treatment options", "Read about therapies, medicines and procedures."],
];

export default function ConditionsHub({ hub }: { hub: Hub }) {
  const guides = hub.planned.flatMap(({ title, href, blurb }) => {
    if (!href) return [];
    const slug = href.split("/").pop()!;
    const guide = CONDITION_ARTICLES.find((item) => item.slug === slug)!;
    const Figure = atlasFigures[slug];
    return [{
      title, href, blurb, slug,
      description: guide.description,
      review: reviewLabel(guide),
      treatments: guide.related.filter((item) => item.href.startsWith("/treatments/"))
        .map(({ title, href }) => ({ title, href })),
      illustrations: figures
        .filter(item => item.hub === "conditions" && item.slug === slug)
        .map(item => ({ title: item.title, href: figurePath(item), image: figureImage(item) })),
      figure: Figure ? <Figure /> : null,
    }];
  }).sort((a, b) => a.title.localeCompare(b.title, "en"));

  return (
    <article className="mx-auto max-w-6xl px-4 py-6 text-[length:var(--editorial-reading-size)] text-body sm:px-6 sm:pb-14">
      <nav aria-label="Breadcrumb" className="text-sm text-subtle">
        <Link prefetch={false} href="/" className="underline underline-offset-2">Home</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{hub.title}</span>
      </nav>
      <ConditionExplorer illustrated={figures.filter(f => f.hub === "conditions").map(f => f.slug)}
        guides={guides}
        byline={<ReviewByline status={hub.status} review={hub.review} lastUpdated={hub.lastUpdated} hub={hub.slug} />}
      >
        <div id="urgent-care" tabIndex={-1} className="mb-6 scroll-mt-24">
          <UrgentNotice />
        </div>
        <section id="today" className="grid scroll-mt-24 items-center gap-6 rounded-2xl border border-line bg-[#e0f1ea] p-5 sm:p-9 lg:grid-cols-2 dark:bg-note">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">Practical next steps</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">What might help today?</h2>
            <p className="mt-3">Compare approaches to pain relief or make a list of questions to bring to your next visit.</p>
          </div>
          <ul className="divide-y divide-edge">
            {steps.map(([href, label]) => (
              <li key={href}>
                <Link prefetch={false} href={href} className="flex min-h-11 items-center justify-between gap-3 py-3 font-semibold text-brand-strong hover:underline">
                  {label}<span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </ConditionExplorer>

      <section className="border-t border-line py-10">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">Continue learning</p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Beyond a diagnosis</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {learning.map(([art, href, title, description]) => (
            <Link prefetch={false} key={href} href={href} className="group flex overflow-hidden rounded-xl border border-line bg-surface hover:border-brand md:block">
              <Image unoptimized src={`/clinical/${art}.webp`} alt="" width={360} height={132} className="w-1/4 object-cover md:h-32 md:w-full" />
              <div className="p-4">
                <h3 className="text-2xl font-semibold text-ink group-hover:underline">{title}</h3>
                <p className="mt-2 text-muted">{description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section id="about-guides" className="grid scroll-mt-24 gap-6 rounded-2xl bg-note p-5 sm:p-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-3xl font-semibold text-ink">About these guides</h2>
          <p>Our editorial policy explains how we choose sources, review guides and handle corrections.</p>
          <div className="mt-3 flex flex-wrap gap-x-6 font-semibold text-brand-strong underline underline-offset-4">
            <Link prefetch={false} href="/about" className="py-2">Editorial policy</Link>
            <Link prefetch={false} href="/reviewers" className="py-2">Medical review</Link>
          </div>
        </div>
        <div className="editorial-reading space-y-4">
          {hub.intro.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>
    </article>
  );
}
