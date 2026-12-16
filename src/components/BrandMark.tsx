import { MARK } from "@/lib/brand";

export default function BrandMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" className={className}>
      <rect width="32" height="32" rx="7" fill={MARK.tile} />
      <circle cx="9.5" cy="9" r="3.6" fill={MARK.point} />
      <path
        d={MARK.path}
        fill="none"
        stroke={MARK.lines}
        strokeWidth={MARK.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
