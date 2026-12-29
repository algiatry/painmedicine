"use client";

export function PlateControls<T extends string>({ layer, select, layers }: {
  layers: Record<T, string>;
  layer: T;
  select: (value: T) => void;
}) {
  return (
    <div className="px-2 py-2 text-center text-sm text-slate-800 print:hidden">
      <div role="group" aria-label="Highlight a feature" className="flex flex-wrap justify-center gap-1">
        {(Object.keys(layers) as T[]).map((name) => (
          <button key={name} type="button" aria-pressed={layer === name}
            onClick={() => select(name)}
            className="min-h-11 rounded-md border border-slate-400 bg-white px-2 font-semibold hover:underline aria-pressed:border-teal-800 aria-pressed:bg-teal-800 aria-pressed:text-white">
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mx-auto mt-2 max-w-lg text-pretty">{layers[layer]}</p>
    </div>
  );
}
