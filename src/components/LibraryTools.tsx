import Image from "next/image";
import Link from "next/link";
import { guideCover } from "@/lib/guideCover";
import { guideAnchor } from "@/lib/illustrations";
import ClinicalIcon from "./ClinicalIcon";

export function GuideImage({ hub, slug }: { hub: "conditions" | "treatments"; slug: string }) {
  return (
    <Image
      unoptimized
      src={guideCover({ hub, slug })}
      alt=""
      width={380}
      height={154}
      className="mb-3 h-40 w-full rounded-md object-cover"
    />
  );
}

export function FigureLink({ slug, title }: { slug: string; title: string }) {
  return (
    <Link
      href={`/illustrations#${guideAnchor(slug)}`}
      prefetch={false}
      className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-brand-strong hover:underline"
    >
      <ClinicalIcon name="book" /> Illustrations<span className="sr-only"> for {title}</span>
    </Link>
  );
}

export function LayoutSwitch({ list, change }: { list: boolean; change: (list: boolean) => void }) {
  return (
    <div className="atlas-tools flex gap-1">
      {(["grid", "list"] as const).map((name) => (
        <button
          key={name}
          className="grid size-11 place-items-center rounded-md text-brand-strong hover:bg-note aria-pressed:bg-note aria-pressed:outline"
          aria-label={name === "list" ? "List view" : "Grid view"}
          aria-pressed={list === (name === "list")}
          onClick={() => change(name === "list")}
        >
          <ClinicalIcon name={name} />
        </button>
      ))}
    </div>
  );
}
