import Link from "next/link";
import { followUpGuides } from "@/lib/followUpGuides";
import illustratedGuides from "@/generated/illustratedGuides.json";
import { guideAnchor } from "@/lib/illustrations";
import type { Article } from "@/lib/understanding";
import ArticleEmblem from "./ArticleEmblem";
import HubIcon from "./HubIcon";

export default function GuideNextSteps({ article }: { article: Article }) {
  const illustrated = illustratedGuides.includes(article.slug);
  const direct = followUpGuides.get(`/${article.hub}/${article.slug}`);
  const topics = direct?.map(guide => ({
    ...guide,
    icon: <HubIcon href={guide.href.startsWith("/research-observatory/")
      ? "/future-of-pain-medicine" : `/${guide.href.split("/")[1]}`} className="size-7 text-[#115e59]" />,
  })) ?? [
    { hub: "conditions", label: "Related conditions", fallback: "Browse conditions" },
    { hub: "treatments", label: "Treatment options", fallback: "Browse treatments" },
  ].map(({ hub, label, fallback }) => {
    const count = article.related.filter(({ href }) => href.split("/")[1] === hub).length;
    return {
      href: count ? `#related-${hub}` : `/${hub}`,
      label: count ? label : fallback,
      detail: count ? `${count} related ${count === 1 ? "guide" : "guides"}` : "All guides",
      icon: <HubIcon href={`/${hub}`} className="size-7 text-[#115e59]" />,
    };
  });
  const steps = [
    {
      href: illustrated ? `/illustrations#${guideAnchor(article.slug)}` : "/illustrations",
      label: illustrated ? "View illustrations" : "Illustration library",
      detail: illustrated ? "From this guide" : "Browse all topics",
      icon: <ArticleEmblem slug={article.slug} className="size-9" />,
    },
    ...topics,
    {
      href: "/visit-checklist",
      label: "Prepare for a visit",
      detail: "Printable checklist",
      icon: <ArticleEmblem slug="your-first-visit" className="size-9" />,
    },
  ];

  return (
    <nav aria-label="After reading" className="no-print @container mt-5 rounded-2xl border border-note-line bg-note p-3 sm:p-5">
      <p className="mb-3 font-serif text-xl font-semibold text-note-ink">What would help you next?</p>
      <ul className="grid gap-2.5 @min-[33rem]:grid-cols-2">
        {steps.map(({ href, label, detail, icon }) => {
          const local = href.startsWith("#");
          const className = "group flex h-full items-center gap-3 rounded-xl border border-line bg-surface p-3 hover:border-brand";
          const content = (
            <>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-plate">{icon}</span>
              <span className="min-w-0 flex-1 wrap-anywhere">
                <span className="block font-semibold text-brand-strong group-hover:underline">{label}</span>
                <span className="block text-sm text-muted">{detail}</span>
              </span>
              <span aria-hidden="true" className="text-xl text-brand-strong">{local ? "↑" : "→"}</span>
            </>
          );
          return (
            <li key={href} className={href.startsWith("/illustrations#") ? "[@media(scripting:none)]:hidden" : undefined}>
              {local ? <a href={href} className={className}>{content}</a> : (
                <Link href={href} prefetch={false} className={className}>{content}</Link>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-2 flex flex-wrap justify-between gap-x-3 text-sm font-semibold text-brand-strong underline underline-offset-4">
        {article.hub === "conditions" && (
          <Link href="/treatments#compare" prefetch={false} className="py-3">Compare treatment guides</Link>
        )}
        <Link href="/pain-toolkit" prefetch={false} className="py-3">Pain Toolkit</Link>
        {illustrated && <Link href="/illustrations" prefetch={false} className="py-3">Illustration library</Link>}
        <a href="#main-content" className="py-3">Back to top ↑</a>
      </div>
    </nav>
  );
}
