import Link from "next/link";
import { NAV, SUPPORT_LINKS } from "@/lib/site";

const labels = new Map(
  [...NAV, ...SUPPORT_LINKS].map(({ href, label }) => [href.slice(1), label]),
);

labels.set("research-observatory", "Pain Research Observatory");
labels.set("research-briefings", "Research briefings");

type Props = {
  segments: [string, ...string[]];
  currentLabel: string;
};

/**
 * The visible trail. Pages pass the same trail to breadcrumbList() in their
 * single JSON-LD @graph, so markup and structured data cannot drift.
 */
export function breadcrumbTrail({ segments, currentLabel }: Props) {
  const trail = [{ name: "Home", path: "/" }];
  for (const [index, segment] of segments.entries()) {
    const name = index === segments.length - 1 ? currentLabel : labels.get(segment);
    if (!name) throw new Error(`Missing breadcrumb label for ${segment}`);
    trail.push({ name, path: "/" + segments.slice(0, index + 1).join("/") });
  }
  return trail;
}

export default function Breadcrumbs({ trail }: { trail: ReturnType<typeof breadcrumbTrail> }) {
  return (
    <nav aria-label={`Breadcrumb: ${trail.map(item => item.name).join(" / ")}`} className="text-sm text-subtle">
      <ol className="flex items-center gap-x-2 sm:flex-wrap sm:gap-y-1">
        {trail.map(({ name, path }, index) => {
          const current = index === trail.length - 1;
          return (
            <li key={path} className={`flex min-w-0 items-center gap-2 ${current ? "flex-1 sm:flex-initial" : "max-w-[42%] sm:max-w-none"}`}>
              {index > 0 && <span aria-hidden="true" className="text-faint">/</span>}
              {current ? (
                <span aria-current="page" className="max-sm:truncate text-body">{name}</span>
              ) : (
                <Link href={path} prefetch={false} className="max-sm:truncate hover:text-brand hover:underline">{name}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
