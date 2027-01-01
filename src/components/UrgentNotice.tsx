import { GENERAL_URGENT_SIGNS, URGENT_SIGNS } from "@/lib/urgentSigns";

/** Urgent-care box. Pass a condition slug for signs specific to that guide. */
export default function UrgentNotice({ slug }: { slug?: string }) {
  const signs = (slug && URGENT_SIGNS[slug]) || GENERAL_URGENT_SIGNS;
  const link = "underline underline-offset-2";
  return (
    <aside
      aria-label="Red flags: when to seek urgent care"
      className="rounded-md border border-caution-line border-s-4 border-s-caution-ink bg-caution px-4 py-4 sm:px-5 text-sm text-caution-ink"
    >
      <p className="font-semibold">Red flags: when to seek urgent care</p>
      {signs.now && <p className="mt-1 leading-relaxed">{signs.now}</p>}
      {signs.soon && <p className="mt-2 leading-relaxed">{signs.soon}</p>}
      {signs.section && (
        <p className="mt-2">
          <a className={link} href={`#${signs.section}`}>More about urgent signs</a>
        </p>
      )}
      {signs.sources && (
        <p className="mt-2">
          Sources:{" "}
          {signs.sources.map((s, i) => (
            <span key={s.href}>
              {i > 0 && "; "}
              <a className={link} href={s.href}>{s.label}</a>
            </span>
          ))}
        </p>
      )}
    </aside>
  );
}
