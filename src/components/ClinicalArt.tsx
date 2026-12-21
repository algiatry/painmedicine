import Image from "next/image";

// The browser selects one format before fetching. Keep the WebP source for
// older browsers and let the parent reserve space for the decorative image.
export default function ClinicalArt({ src, className, eager = false }: {
  src: string;
  className: string;
  eager?: boolean;
}) {
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={src.replace("/clinical/", "/clinical/avif/").replace(/\.webp$/, ".avif")} />
      <Image src={src} alt="" fill unoptimized className={className}
        loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />
    </picture>
  );
}
