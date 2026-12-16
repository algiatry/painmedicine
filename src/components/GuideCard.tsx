import Image from "next/image";
import Link from "next/link";

const guides = {
  specialty: { title: "Pain medicine", href: "/what-is-pain-medicine", art: "/clinical/medicine.webp" },
  pain: { title: "Understand pain", href: "/understanding-pain", art: "/clinical/neuron.webp", hint: "How pain signals work" },
  conditions: { title: "Conditions", href: "/conditions", art: "/clinical/spine.webp", hint: "Browse by body area" },
  treatments: { title: "Treatments", href: "/treatments", art: "/clinical/therapy.webp", hint: "Compare options and risks" },
  today: { title: "Pain relief today", href: "/pain-relief-today", art: "/clinical/pool.webp", hint: "Help for a flare or a difficult night" },
  situation: { title: "Pain by situation", href: "/pain-relief-by-situation", art: "/clinical/walk.webp", hint: "Start with what’s getting in your way" },
  visit: { title: "Prepare for a visit", href: "/visit-checklist", art: "/clinical/visit.webp", hint: "Choose questions to bring" },
  observatory: { title: "Research Observatory", href: "/research-observatory", art: "/clinical/research.webp", hint: "Explore areas of active research" },
  pipeline: { title: "Treatment pipeline", href: "/future-of-pain-medicine/pipeline", art: "/clinical/medicine.webp", hint: "See what’s being studied" },
  future: { title: "Future of pain medicine", href: "/future-of-pain-medicine", art: "/clinical/neuron.webp", hint: "Explore emerging approaches" },
};

export type GuideKey = keyof typeof guides;

export default function GuideCard({ name, current, onNavigate }: {
  name: GuideKey;
  current?: string;
  onNavigate?: () => void;
}) {
  const guide = guides[name];
  const active = current === guide.href ? "page" : current?.startsWith(guide.href + "/") ? "location" : undefined;
  return (
    <Link href={guide.href} prefetch={false} onNavigate={onNavigate} aria-current={active}
      className="@container/card group flex h-full min-w-0 overflow-hidden rounded-lg border border-line bg-surface text-ink hover:border-brand aria-[current]:border-brand aria-[current]:bg-note md:flex-col">
      <span className="relative hidden w-[32%] shrink-0 overflow-hidden bg-plate @min-[15rem]/card:block md:block md:aspect-[2.15] md:w-full">
        <Image src={guide.art} alt="" fill unoptimized className="object-cover object-[center_38%]" />
      </span>
      <span className="flex min-h-16 min-w-0 flex-1 items-center justify-between gap-2 p-3 wrap-anywhere md:p-5">
        <span>
          <strong className="block font-serif text-xl leading-tight font-semibold tracking-tight group-hover:underline md:text-2xl">{guide.title}</strong>
          {!onNavigate && "hint" in guide && <span className="mt-1 block text-base text-muted">{guide.hint}</span>}
        </span>
        <span aria-hidden="true" className="hidden text-xl text-brand-strong motion-safe:transition-transform motion-safe:group-hover:translate-x-1 @min-[15rem]/card:inline">→</span>
      </span>
    </Link>
  );
}
