import PrintableResources from "@/components/PrintableResources";
import Image from "next/image";
import Link from "next/link";
import DirectoryLinks from "./DirectoryLinks";
import SearchForm from "@/components/SearchForm";
import { guideDirectory } from "@/lib/guideDirectory";

const count = guideDirectory.reduce((total, section) => total + section.guides.length, 0);
const link = "inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4";

export default function GuideDirectory() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 wrap-anywhere sm:px-6 sm:py-12">
      <header className="grid items-center gap-10 lg:grid-cols-[1fr_19rem]">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-strong">Guide library</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Find a pain guide</h1>
          <p className="mt-2 text-lg">Search by symptom, treatment or medical term, or browse all {count} guides below.</p>
          <SearchForm />
        </div>
        <Image src="/clinical/medicine.webp" alt="" width={760} height={504} unoptimized
          className="hidden h-52 w-full rounded-2xl object-cover lg:block" />
      </header>
      <div className="mt-4 flex flex-wrap gap-x-6 border-b border-line pb-4">
        <a href="#printables" className={link}>Print a diary or checklist</a>
        <Link href="/pain-relief-by-situation#goals" prefetch={false} className={link}>Choose a reading goal</Link>
        <Link href="/glossary" prefetch={false} className={link}>Look up a definition</Link>
        <Link href="/find-help" prefetch={false} className={link}>Find a specialist</Link>
      </div>
      <div className="mt-7 grid items-start gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
        <nav id="directory" tabIndex={-1} aria-labelledby="directory-title"
          className="scroll-mt-24 rounded-2xl bg-note p-4 sm:p-5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
          <h2 id="directory-title" className="text-2xl font-semibold text-note-ink">Browse by topic</h2>
          <ul className="mt-2 grid gap-x-5 sm:grid-cols-2 lg:grid-cols-1">
            {guideDirectory.map(section => (
              <li key={section.id} className="border-t border-note-line">
                <a href={"#" + section.id} className="flex min-h-12 items-center justify-between gap-2 py-2 font-semibold text-brand-strong hover:underline">
                  {section.title}
                  <span className="text-sm tabular-nums text-note-ink">{section.guides.length}<span className="sr-only"> guides</span></span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <DirectoryLinks>
          {guideDirectory.map(({ id, title, art, guides }) => (
            <section key={id} aria-labelledby={id}>
              <div className="flex items-center gap-4">
                <Image src={`/clinical/${art}.webp`} alt="" width={76} height={56} unoptimized
                  className="h-14 w-[4.75rem] rounded-lg object-cover" />
                <h2 id={id} tabIndex={-1} className="scroll-mt-28 text-3xl font-semibold leading-tight text-ink">{title}</h2>
              </div>
              <ul className="mt-4 grid gap-x-7 sm:grid-cols-2">
                {guides.map(guide => (
                  <li key={guide.href} className="border-t border-line">
                    <Link href={guide.href} prefetch={false} data-directory-guide=""
                      className="flex min-h-12 items-center justify-between gap-3 py-3 text-lg font-semibold leading-snug text-brand-strong hover:underline">
                      {guide.title}<span aria-hidden="true" className="text-base">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <a href="#directory" className={link + " mt-1 text-sm lg:hidden"}>Back to topics ↑</a>
            </section>
          ))}
        </DirectoryLinks>
      </div>
      <PrintableResources />
    </div>
  );
}
