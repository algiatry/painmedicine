import HubIcon from "./HubIcon";
import ClinicalArt from "./ClinicalArt";
import Link from "next/link";

const guides = {
  pain: { title: "How pain works", href: "/understanding-pain", art: "/clinical/neuron.webp", hint: "Follow pain signals through the nervous system." },
  conditions: { title: "Conditions", href: "/conditions", art: "/clinical/spine.webp", hint: "Find guides by diagnosis or body area." },
  treatments: { title: "Treatments", href: "/treatments", art: "/clinical/therapy.webp", hint: "Compare approaches, benefits and risks." },
  observatory: { title: "Research", href: "/research-observatory", art: "/clinical/research.webp", hint: "See what’s being studied and what’s available." },
};

export default function GuideCard({ name }: { name: keyof typeof guides }) {
  const guide = guides[name];
  return (
    <Link href={guide.href} prefetch={false}
      className="@container/card group card-lift flex h-full min-w-0 overflow-hidden rounded-2xl border border-line bg-surface text-ink hover:border-brand focus-visible:border-brand md:flex-col">
      <span className="relative hidden w-[32%] shrink-0 overflow-hidden bg-plate @min-[15rem]/card:block md:block md:aspect-[1.85] md:w-full">
        <ClinicalArt src={guide.art} className="object-cover object-[center_38%]" />
        <span className={`absolute bottom-2 left-2 grid size-9 place-items-center rounded-full shadow-sm ring-2 ring-white/70 md:bottom-3 md:left-4 md:size-11 ${
          name === "pain" || name === "conditions" ? "bg-[#d6f5ec] text-[#095d57]" : "bg-[#ffe0c6] text-[#743f21]"
        }`}>
          <HubIcon href={guide.href} className="size-6 md:size-7" />
        </span>
      </span>
      <span className="flex min-h-16 min-w-0 flex-1 items-center justify-between gap-2 p-3 wrap-anywhere md:items-start md:p-4">
        <span>
          <strong className="block font-serif text-xl leading-tight font-semibold tracking-tight group-hover:underline md:text-2xl">{guide.title}</strong>
          <span className="mt-1 block text-base text-muted">{guide.hint}</span>
        </span>
        <span aria-hidden="true" className="hidden self-center text-xl text-brand-strong motion-safe:transition-transform motion-safe:group-hover:translate-x-1 @min-[15rem]/card:inline">→</span>
      </span>
    </Link>
  );
}
