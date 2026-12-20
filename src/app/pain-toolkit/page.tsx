import PrintableResources from "@/components/PrintableResources";
import Image from "next/image";
import { getHub } from "@/lib/hubs";
import { pageMetadata } from "@/lib/metadata";
import Toolkit from "./Toolkit";

export const metadata = pageMetadata({
  path: "/pain-toolkit",
  title: "Pain Toolkit | Journal, Saved Guides and Visit Planner",
  description: "Use a 0–10 pain journal, download your own visit notes, compare treatments and print questions for your appointment. No account needed.",
});

const topics = [
  "medications-for-pain", "interventional-procedures",
  "physical-and-behavioral-therapies", "movement-as-medicine",
];

export default function PainToolkitPage() {
  const guides = getHub("treatments")!.planned;
  const options = topics.map(slug => {
    const href = "/treatments/" + slug;
    const guide = guides.find(item => item.href === href);
    if (!guide) throw new Error("Missing toolkit guide " + href);
    return { ...guide, href };
  });

  return (
    <article className="wrap-anywhere">
      <header className="no-print bg-[#173f3a] text-white">
        <div className="mx-auto grid max-w-6xl sm:grid-cols-[2fr_1fr] items-center gap-x-4 sm:gap-x-8 px-4 py-8 sm:px-6">
          <div>
            <p className="text-sm font-bold tracking-widest uppercase">Your pain toolkit</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              What would make <em className="block text-sunlight not-italic forced-colors:text-[CanvasText]">today a little easier?</em>
            </h1>
          </div>
          <Image unoptimized src="/clinical/pool.webp" alt="" width={762} height={506} className="order-last mt-4 h-36 w-full rounded-md object-cover sm:order-none sm:row-span-2 sm:mt-0 sm:h-auto" />
          <p className="col-span-full mt-4 sm:col-span-1">Choose one place to start. Prefer paper? <a className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href="#printables">Print a diary or checklist</a>.</p>
        </div>
      </header>
      <Toolkit options={options} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PrintableResources />
      </div>
    </article>
  );
}
