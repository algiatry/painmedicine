import Image from "next/image";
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
      className="@container/card group flex h-full min-w-0 overflow-hidden rounded-lg border border-line bg-surface text-ink hover:border-brand md:flex-col">
      <span className="relative hidden w-[32%] shrink-0 overflow-hidden bg-plate @min-[15rem]/card:block md:block md:aspect-[1.85] md:w-full">
        <Image src={guide.art} alt="" fill unoptimized className="object-cover object-[center_38%]" />
      </span>
      <span className="flex min-h-16 min-w-0 flex-1 items-center justify-between gap-2 p-3 wrap-anywhere md:p-4">
        <span>
          <strong className="block font-serif text-xl leading-tight font-semibold tracking-tight group-hover:underline md:text-2xl">{guide.title}</strong>
          <span className="mt-1 block text-base text-muted">{guide.hint}</span>
        </span>
        <span aria-hidden="true" className="hidden text-xl text-brand-strong motion-safe:transition-transform motion-safe:group-hover:translate-x-1 @min-[15rem]/card:inline">→</span>
      </span>
    </Link>
  );
}
