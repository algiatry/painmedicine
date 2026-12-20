import Link from "next/link";

const profiles = new Map([
  ["Rimegepant", "/treatments/cgrp-and-headache-treatments#rimegepant"],
  ["VX-993", "/future-of-pain-medicine/vx-993"],
  ["Cebranopadol", "/future-of-pain-medicine/cebranopadol"],
  ["Suzetrigine", "/treatments/suzetrigine"],
]);

export default function ResearchProfileLink({ name }: { name: string }) {
  const href = profiles.get(name);
  if (!href) return null;
  return (
    <Link href={href} prefetch={false} className="flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4">
      {name === "Rimegepant" ? "Read about rimegepant safety" : `Read the ${name} guide`} →
    </Link>
  );
}
