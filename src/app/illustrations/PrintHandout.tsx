"use client";

export default function PrintHandout() {
  return (
    <button type="button" className="atlas-tools min-h-11 rounded-md border border-edge px-3 font-semibold text-brand-strong hover:bg-note"
      onClick={() => window.print()}>
      Print visit handout
    </button>
  );
}
