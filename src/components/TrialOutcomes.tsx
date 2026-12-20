import type { Study } from "@/lib/researchTopics";

export default function TrialOutcomes({ study }: { study: Study }) {
  return (
    <div className="space-y-4">
      {study.outcomes?.map(({ label, unit, treatment, placebo }) => {
        const percent = unit === "percent";
        const difference = Math.abs(treatment - placebo).toFixed(1);
        return (
          <div key={label} className="rounded-xl bg-note p-4">
            <h3 className="font-semibold text-ink">{label}</h3>
            <dl className="my-3 space-y-3">
              {([[study.name, treatment], ["Placebo", placebo]] as const).map(([arm, value]) => (
                <div key={arm} className="flex flex-wrap justify-between gap-x-3">
                  <dt>{arm}</dt>
                  <dd className="font-bold tabular-nums">{percent ? value + "%" : Math.abs(value) + (value < 0 ? " fewer days" : " more days")}</dd>
                  {percent && <dd className="mt-1 w-full h-3 overflow-hidden rounded-full bg-black/10 dark:bg-white/20" aria-hidden="true">
                    <div className={arm === "Placebo" ? "h-full bg-amber-600" : "h-full bg-teal-700 dark:bg-teal-400"} style={{width: value + "%"}} />
                  </dd>}
                </div>
              ))}
            </dl>
            <p className="text-sm">Difference of {difference} {percent ? "percentage points" : "migraine days per month"} between groups.</p>
          </div>
        );
      })}
    </div>
  );
}
