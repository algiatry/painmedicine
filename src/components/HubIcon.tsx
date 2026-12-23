import type { ReactNode } from "react";

/**
 * One glyph per hub, drawn in the brand's stroke style (round caps, single
 * weight, currentColor). Metaphors stay calm on purpose — ripples, not
 * lightning bolts; a settling wave, not a flatline.
 */
const ICONS: Record<string, ReactNode> = {
  "/glossary": (
    <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" />
  ),
  "/": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m16 8-2.5 5.5L8 16l2.5-5.5Z" />
    </>
  ),
  // The specialty: a credential plate, not a clinic plus.
  "/what-is-pain-medicine": (
    <>
      <rect x="4" y="5.5" width="16" height="13" rx="2" />
      <path d="M7 10h10M7 14h6.5" />
    </>
  ),
  // Understanding: the settling signal, contained — pain made legible.
  "/understanding-pain": (
    <>
      <path d="M2 12c5 0 4-7 9-7s4 14 11 14M2 12c5 0 4 7 9 7s4-14 11-14" />
      <circle cx="2" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  // Treatments: parallel options, including non-medication care.
  "/treatments": (
    <>
      <path d="M2 12h16M6 12c6 0 4-7 10-7h2M6 12c6 0 4 7 10 7h2" />
      {[5, 12, 19].map(y => <circle key={y} cx="20" cy={y} r="1.8" />)}
    </>
  ),
  // Conditions: concentric rings around a site — where it hurts.
  "/conditions": (
    <>
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="8.7" />
    </>
  ),
  // A lens for studies in the research observatory.
  "/research-observatory": (
    <>
      <circle cx="10" cy="10" r="7.5" />
      <path d="m15.5 15.5 6 6M6 11l3-3 2.5 2.5L14 8" />
    </>
  ),
  // The future: a rising trajectory.
  "/future-of-pain-medicine": (
    <>
      <path d="M4 18.5c4.5 0 6-2.5 8-6.5s3.5-6.5 8-6.5" />
      <path d="M16.2 5.5H20v3.8" />
    </>
  ),
};

export default function HubIcon({
  href,
  className,
}: {
  href: string;
  className?: string;
}) {
  const glyph = ICONS[href];
  if (!glyph) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {glyph}
    </svg>
  );
}
