import Image from "next/image";
import Link from "next/link";

const guides = {
  specialty: { title: "Pain medicine", href: "/what-is-pain-medicine", art: "/valley.svg" },
  pain: { title: "Understand pain", href: "/understanding-pain", art: "/discovery/signal.svg", hint: "How pain signals work" },
  conditions: { title: "Conditions", href: "/conditions", art: "/discovery/garden.svg", hint: "Browse by body area" },
  treatments: { title: "Treatments", href: "/treatments", art: "/situations/path.svg", hint: "Compare options and risks" },
  today: { title: "Pain relief today", href: "/pain-relief-today", art: "/today/day.svg", hint: "Help for a flare or a difficult night" },
  situation: { title: "Pain by situation", href: "/pain-relief-by-situation", art: "/valley.svg", hint: "Start with what’s getting in your way" },
  visit: { title: "Prepare for a visit", href: "/visit-checklist", art: "/discovery/garden.svg", hint: "Choose questions to bring" },
  observatory: { title: "Research Observatory", href: "/research-observatory", art: "/research/observatory.svg", hint: "Explore areas of active research" },
  pipeline: { title: "Treatment pipeline", href: "/future-of-pain-medicine/pipeline", art: "/discovery/signal.svg", hint: "See what’s being studied" },
  future: { title: "Future of pain medicine", href: "/future-of-pain-medicine", art: "/today/night.svg", hint: "Explore emerging approaches" },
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
      className="@container/card group flex h-full min-w-0 overflow-hidden rounded-2xl border border-line bg-surface text-ink hover:border-brand aria-[current]:border-brand aria-[current]:bg-note md:flex-col">
      <span className={`relative hidden w-[29%] shrink-0 @min-[15rem]/card:block md:block overflow-hidden md:h-32 md:w-full ${guide.art.includes("garden") ? "bg-[#eaf2e8]" : "bg-evergreen"}`}>
        <Image src={guide.art} alt="" fill unoptimized
          className={`motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105 ${guide.art.startsWith("/today/") ? "object-cover" : "object-contain"}`} />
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
