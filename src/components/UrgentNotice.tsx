export default function UrgentNotice() {
  return (
    <aside
      aria-label="Red flags: when to seek urgent care"
      className="rounded-md border border-caution-line border-s-4 border-s-caution-ink bg-caution px-4 py-4 sm:px-5 text-sm text-caution-ink"
    >
      <p className="font-semibold">Red flags: when to seek urgent care</p>
      <p className="mt-1 leading-relaxed">
        Seek immediate medical evaluation for sudden severe pain, new
        weakness or numbness in a limb, loss of bowel or bladder control,
        fever with back or neck pain, or pain after major trauma.
      </p>
    </aside>
  );
}
