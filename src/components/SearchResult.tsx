import type { SearchEntry } from "@/lib/search";
import HubIcon from "./HubIcon";

export default function SearchResult({ entry, compact = false }: { entry: SearchEntry; compact?: boolean }) {
  const hub = entry.section === "Page" ? "/" : entry.href.split("#")[0].split("/").slice(0, 2).join("/");
  return (
    <div className="flex items-start gap-3 wrap-anywhere">
      <HubIcon href={hub} className="mt-1 hidden size-10 shrink-0 rounded-full bg-note p-2 text-note-ink min-[22rem]:block" />
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 text-xs">
          <span className="font-semibold uppercase tracking-wide text-brand-strong">{entry.section}</span>
          {entry.reviewLabel && <span className="text-muted">{entry.reviewLabel}</span>}
        </div>
        <p className="mt-1 font-serif text-xl leading-tight font-semibold text-ink group-hover:underline">{entry.title}</p>
        <p className={`mt-1 text-sm text-muted ${compact ? "line-clamp-2" : ""}`}>{entry.summary}</p>
      </div>
    </div>
  );
}
