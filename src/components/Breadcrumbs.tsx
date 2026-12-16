import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/schema";
import { NAV, SUPPORT_LINKS } from "@/lib/site";
import JsonLd from "./JsonLd";

const labels = new Map(
  [...NAV, ...SUPPORT_LINKS].map(({ href, label }) => [href.slice(1), label]),
);

type Props = {
  segments: [string, ...string[]];
  currentLabel: string;
};

export default function Breadcrumbs({ segments, currentLabel }: Props) {
  const trail = [{ name: "Home", path: "/" }];
  for (const [index, segment] of segments.entries()) {
    const name = index === segments.length - 1 ? currentLabel : labels.get(segment);
    if (!name) throw new Error(`Missing breadcrumb label for ${segment}`);
    trail.push({ name, path: "/" + segments.slice(0, index + 1).join("/") });
  }

  return (
    <nav aria-label={`Breadcrumb: ${trail.map(item => item.name).join(" / ")}`} className="text-sm text-subtle">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <ol className="flex items-center gap-x-2 sm:flex-wrap sm:gap-y-1">
        {trail.map(({ name, path }, index) => {
          const current = index === trail.length - 1;
          return (
            <li key={path} className={`flex min-w-0 items-center gap-2 ${current ? "flex-1 sm:flex-initial" : "max-w-[42%] sm:max-w-none"}`}>
              {index > 0 && <span aria-hidden="true" className="text-faint">/</span>}
              {current ? (
                <span aria-current="page" className="max-sm:truncate text-body">{name}</span>
              ) : (
                <Link href={path} className="max-sm:truncate hover:text-brand hover:underline">{name}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
