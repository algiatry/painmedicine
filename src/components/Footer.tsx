import Link from "next/link";
import { SITE, NAV, SUPPORT_LINKS, HELP_LINES, TREATMENT_COMPARISON } from "@/lib/site";
import BrandMark from "@/components/BrandMark";

const patientTools = [
  { label: "Pain toolkit", href: "/pain-toolkit" },
  { label: "Reading paths", href: "/reading-paths" },
  { label: "Visit checklist", href: "/visit-checklist" },
  { label: "Compare treatments", href: TREATMENT_COMPARISON.href },
];

function FooterNav({ title, links, tools = false }: {
  title: string;
  links: readonly { label: string; href: string }[];
  tools?: boolean;
}) {
  return (
    <nav aria-label={title} className={tools ? "col-span-full row-start-2 border-y border-[#49706c] py-4 @min-[54rem]:col-auto @min-[54rem]:row-auto @min-[54rem]:border-0 @min-[54rem]:py-0" : undefined}>
      <p className="mb-2 text-lg font-semibold text-[#b4f3e4]">{title}</p>
      <ul className={tools ? "flex flex-wrap gap-x-5 @min-[54rem]:block" : undefined}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} prefetch={false} className="inline-flex min-h-11 items-center py-1 underline-offset-4 hover:underline @min-[54rem]:min-h-8">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="@container mt-auto border-t-[3px] border-brand bg-[#103d3c] text-[#e0efec] forced-colors:text-[CanvasText] forced-colors:[&_p]:text-[CanvasText] forced-colors:[&_h2]:text-[CanvasText] forced-colors:[&_a]:text-[LinkText] forced-colors:[&_svg]:text-[CanvasText]">
      <section aria-labelledby="footer-help" className="bg-[#e6f3ef] text-[#20282a] dark:bg-[#162e33] dark:text-white">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 py-6 @min-[54rem]:grid-cols-[1fr_1.2fr_1.2fr] @min-[54rem]:gap-7 @min-[54rem]:px-6 @min-[54rem]:py-8">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-strong">U.S. support</p>
            <h2 id="footer-help" className="text-3xl font-semibold tracking-tight">If you need help now</h2>
            <p className="mt-3">
              For a medical emergency, <a href="tel:911" className="font-bold text-brand-strong underline underline-offset-4">call 911</a>.
            </p>
          </div>
          {HELP_LINES.map((line) => (
            <div key={line.name} className="border-t border-[#91b9b4] pt-4 @min-[54rem]:border-t-0 @min-[54rem]:border-l @min-[54rem]:pt-0 @min-[54rem]:pl-6">
              <p className="text-lg font-bold">{line.name}</p>
              <p className="mt-1 text-[0.9375rem]">{line.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {line.actions.map(({ label, href }) => (
                  <a key={href} href={href} className="inline-flex min-h-11 items-center rounded-md border border-brand-strong px-3 py-2 font-semibold text-brand-strong first:bg-brand-strong first:text-white hover:underline dark:first:text-[#103d3c]">
                    {label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 @min-[54rem]:px-6 [&_a:focus-visible]:outline-white">
        <div className="grid gap-6 py-8 @min-[22rem]:grid-cols-2 @min-[54rem]:grid-cols-[1.4fr_1fr_1fr_1fr] @min-[54rem]:gap-7">
          <div className="col-span-full @min-[54rem]:col-auto">
            <p className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-white">
              <BrandMark size={36} className="shrink-0" />
              {SITE.shortName}
            </p>
            <p className="mt-3 font-[family-name:var(--font-serif)] text-lg text-balance @min-[54rem]:text-2xl">
              {SITE.tagline}
            </p>
          </div>
          <FooterNav title="Explore" links={NAV} />
          <FooterNav title="Patient tools" links={patientTools} tools />
          <FooterNav title="Site" links={SUPPORT_LINKS} />
        </div>

        {/* Medical disclaimer – required on every page */}
        <div className="border-t border-[#49706c] py-5 text-[0.9375rem]">
          <p className="leading-relaxed">
            <strong>Medical disclaimer:</strong> The content on {SITE.name} is for
            educational purposes only. It is not medical advice, and it is not a
            substitute for diagnosis, treatment, or guidance from a licensed
            clinician. Never disregard professional medical advice or delay
            seeking it because of something you read here. Always talk to your
            physician before starting, stopping, or changing any treatment.{" "}
            <Link href="/medical-disclaimer" className="underline underline-offset-4">
              Read the full disclaimer
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4">
            <p>© {new Date().getFullYear()} {SITE.name}</p>
            <a href="#main-content" className="inline-flex min-h-11 items-center text-[#b4f3e4] underline underline-offset-4">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
