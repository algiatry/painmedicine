"use client";

import { useState } from "react";
import Image from "next/image";
import type { Illustration } from "@/lib/illustrations";
import { figureImage } from "@/lib/illustrations";
import Viewer from "./Viewer";

export default function FigureViewer({ item }: { item: Illustration }) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <>
      <Image unoptimized loading="eager" src={item.image} width={1440} height={1080}
        className="paper-only sheet-art" alt={item.title} />
      <button type="button" onClick={() => setOpen(true)}
        className="no-print block w-full cursor-zoom-in rounded-xl bg-plate p-3 text-[#115e59] focus-visible:-outline-offset-4 sm:p-6">
        <Image unoptimized loading="eager" src={figureImage(item)} width={1440} height={1080}
          className="h-[clamp(18rem,54vw,38rem)] w-full object-contain" alt={item.title} />
        <span className="mt-3 block text-base font-semibold">Open full viewer ↗</span>
      </button>
      {open && <Viewer onFigurePage list={[item]} index={0} saved={saved ? [item.title] : []}
        toggle={() => setSaved(value => !value)} close={() => setOpen(false)} />}
    </>
  );
}
