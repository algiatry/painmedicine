"use client";

import Image from "next/image";
import Link from "next/link";
import { lazy, Suspense, useState } from "react";
import { guidePath, type Illustration } from "@/lib/illustrations";
import ClinicalIcon from "../ClinicalIcon";

const Viewer = lazy(() => import("@/app/illustrations/Viewer"));
const arrow = "grid size-11 place-items-center rounded-full border border-edge text-brand-strong hover:bg-surface";

export default function FeaturedFigures({ items, count }: { items: Illustration[]; count: number }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const item = items[index];
  return (
    <section aria-label="Featured illustrations" className="bg-paper py-8 md:py-12">
      <div className="mx-auto grid w-[90%] max-w-[74rem] items-center gap-6 md:grid-cols-2 lg:gap-16">
        <button
          aria-label={`Enlarge diagram — ${item.title}`}
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="relative w-full cursor-zoom-in rounded-xl border border-line bg-white p-4 hover:border-brand [@media(scripting:none)]:hidden"
        >
          <Image
            unoptimized
            src={item.image}
            width={640}
            height={330}
            className="h-52 w-full object-contain md:h-72"
            alt=""
          />
          <ClinicalIcon name="expand" className="absolute top-4 right-4 size-6 text-[#00655f]" />
        </button>
        <noscript>
          <Image
            unoptimized
            src={item.image}
            width={640}
            height={330}
            alt={item.description}
            className="bg-white"
          />
        </noscript>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-strong">Illustration library</p>
          <div aria-live="polite">
            <h2 className="my-3 text-3xl font-semibold tracking-tight text-ink lg:text-4xl">{item.title}</h2>
            <p>{item.caption}</p>
            <p className="my-2 text-base text-muted">{item.review}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 font-semibold text-brand-strong">
            <button
              className="min-h-11 underline underline-offset-4 [@media(scripting:none)]:hidden"
              aria-haspopup="dialog"
              onClick={() => setOpen(true)}
            >
              View diagram
            </button>
            <noscript>
              <Link href={guidePath(item)}>Read guide</Link>
            </noscript>
            <Link prefetch={false} href="/illustrations" className="py-3 hover:underline">
              All {count} illustrations →
            </Link>
          </div>
          <div className="mt-2 flex items-center gap-3 [@media(scripting:none)]:hidden">
            <button
              aria-label="Previous diagram"
              className={arrow}
              onClick={() => setIndex((index + items.length - 1) % items.length)}
            >
              ←
            </button>
            <span className="text-base">
              {index + 1} / {items.length}
            </span>
            <button
              aria-label="Next diagram"
              className={arrow}
              onClick={() => setIndex((index + 1) % items.length)}
            >
              →
            </button>
          </div>
        </div>
      </div>
      {open && (
        <Suspense fallback={<span role="status">Loading illustration…</span>}>
          <Viewer
            list={items}
            index={index}
            saved={saved}
            toggle={(title) =>
              setSaved((current) =>
                current.includes(title) ? current.filter((t) => t !== title) : [...current, title],
              )
            }
            close={() => setOpen(false)}
          />
        </Suspense>
      )}
    </section>
  );
}
