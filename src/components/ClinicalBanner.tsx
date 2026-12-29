import Image from "next/image";

export default function ClinicalBanner({
  art,
  label,
  title,
  children,
  actions,
  compact = false,
}: {
  art: "brain" | "neuron" | "spine" | "therapy" | "pool" | "walk";
  label: string;
  title: string;
  children: React.ReactNode;
  compact?: boolean;
  actions?: React.ReactNode;
}) {
  return (
    <header
      className={`relative isolate overflow-hidden rounded-t-2xl [background:var(--signature-banner)] px-5 text-white sm:px-9 sm:py-10 ${compact ? "pt-4 pb-6" : "py-7"}`}
    >
      <Image
        unoptimized
        loading="eager"
        src={`/clinical/${art}.webp`}
        alt=""
        width={760}
        height={504}
        className={`absolute right-0 -z-10 object-cover md:inset-y-0 md:h-full md:w-[52%] md:opacity-85 md:[mask-image:linear-gradient(90deg,transparent,black_55%)] ${actions
          ? "bottom-0 h-36 w-full [mask-image:linear-gradient(transparent,black_35%)]"
          : "inset-y-0 h-full w-[52%] opacity-15 [mask-image:linear-gradient(90deg,transparent,black_55%)]"}`}
      />
      <div className={actions ? "max-md:pb-32 md:w-1/2" : "md:w-1/2"}>
        <p
          className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-sunlight before:w-7 before:border-t-2"
        >
          {label}
        </p>
        <h1 className={`text-[clamp(2.15rem,4.6vw,4rem)] leading-tight font-semibold tracking-tight ${compact ? "my-1 sm:my-3" : "my-3"}`}>
          {title}
        </h1>
        <p className={compact ? "text-base sm:text-lg" : "text-lg"}>{children}</p>
        {actions}
      </div>
    </header>
  );
}
