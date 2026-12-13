import Image from "next/image";
import { getHub } from "@/lib/hubs";
import { pageMetadata } from "@/lib/metadata";
import Toolkit from "./Toolkit";

export const metadata = pageMetadata({
  path: "/pain-toolkit",
  title: "Pain Toolkit | Journal, Saved Guides and Visit Planner",
  description: "Explore pain guides, compare treatment topics, keep temporary notes and print questions for your next visit. No account needed.",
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
      <header className="no-print bg-[#103d3c] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-[2fr_1fr] items-center px-4 py-8 sm:px-6">
          <div>
            <p className="text-sm font-bold tracking-widest uppercase">Your pain toolkit</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              What would make <em className="block text-[#ffd397] forced-colors:text-[CanvasText]">today a little easier?</em>
            </h1>
          </div>
          <Image src="/research/horizon.svg" alt="" width={440} height={270} className="sm:row-span-2" />
          <p className="col-span-full mt-4 sm:col-span-1">Choose one place to start. Switch tools whenever you like.</p>
        </div>
      </header>
      <Toolkit options={options} />
    </article>
  );
}
