import Image from "next/image";

export default function ClinicalBanner({
  art,
  label,
  title,
  children,
  night = false,
}: {
  art: "neuron" | "spine" | "therapy" | "pool" | "walk";
  label: string;
  title: string;
  children: React.ReactNode;
  night?: boolean;
}) {
  const dark = night || art === "neuron";
  return (
    <header
      className={`relative isolate overflow-hidden rounded-t-lg px-5 py-7 sm:px-9 sm:py-10 ${dark ? "bg-[#08263c] text-white" : "bg-[#e6f2f6] text-[#092e45]"}`}
    >
      <Image
        unoptimized
        loading="eager"
        src={`/clinical/${art}.webp`}
        alt=""
        width={760}
        height={504}
        className="absolute inset-y-0 right-0 -z-10 h-full w-[52%] object-cover opacity-15 [mask-image:linear-gradient(90deg,transparent,black_55%)] md:opacity-100"
      />
      <div className="md:w-[54%]">
        <p
          className={`flex items-center gap-3 text-xs font-bold uppercase tracking-widest before:w-7 before:border-t-2 ${dark ? "text-[#afe7dd]" : "text-[#005d59]"}`}
        >
          {label}
        </p>
        <h1 className="my-3 text-[clamp(2.15rem,4.6vw,4rem)] leading-tight font-semibold tracking-tight">
          {title}
        </h1>
        <p className="text-lg">{children}</p>
      </div>
    </header>
  );
}
