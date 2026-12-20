"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="min-h-11 cursor-pointer rounded-md bg-brand-strong px-5 py-3 font-semibold text-paper"
    >
      Print or save as PDF
    </button>
  );
}
