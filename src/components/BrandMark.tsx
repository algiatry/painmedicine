import { MARK } from "@/lib/brand";

export default function BrandMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" className={className}>
      <rect width="32" height="32" rx="9" fill={MARK.tile} />
      <circle cx="16" cy="8" r="3.8" fill={MARK.sun} />
      <path
        d={MARK.path}
        fill="none"
        stroke={MARK.pages}
        strokeWidth={MARK.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
