import Link from "next/link";
import { ALL_ARTICLES } from "@/lib/articles";
import GuideCard from "./GuideCard";
import DialogLink from "./home/DialogLink";

const directory = [...ALL_ARTICLES].sort((a, b) => a.title.localeCompare(b.title, "en"));

export default function GuideDiscovery() {
  return (
    <section aria-labelledby="explore-heading" className="mx-auto w-[90%] max-w-[74rem] py-8 md:pb-14 md:pt-10">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 md:mb-6">
        <h2
          id="explore-heading"
          className="text-3xl font-semibold tracking-tight text-ink md:text-4xl lg:text-[2.625rem]"
        >
          Explore pain medicine
        </h2>
        <DialogLink
          href="/search"
          title="All guides A–Z"
          label={`All ${directory.length} guides →`}
          className="inline-flex min-h-11 items-center font-semibold text-brand-strong hover:underline"
        >
          <ul>
            {directory.map(({ hub, slug, title }) => (
              <li key={slug}>
                <Link
                  href={`/${hub}/${slug}`}
                  prefetch={false}
                  className="block border-b border-line py-3 font-semibold text-brand-strong hover:underline"
                >
                  {title} →
                </Link>
              </li>
            ))}
          </ul>
        </DialogLink>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {(["conditions", "treatments", "pain", "observatory"] as const).map((name) => (
          <li key={name}>
            <GuideCard name={name} />
          </li>
        ))}
      </ul>
    </section>
  );
}
