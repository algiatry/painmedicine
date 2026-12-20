export default function AcetaminophenNotice() {
  return (
    <aside aria-label="Possible acetaminophen overdose" className="rounded-lg border-s-4 border-caution-ink bg-caution p-5 text-caution-ink">
      <p><strong>If you may have taken too much acetaminophen, get medical help immediately.</strong>{" "}
      In the US, call Poison Help at{" "}
      <a className="font-bold underline" href="tel:+18002221222">1-800-222-1222</a>.
      Symptoms can take days to appear. Do not wait for them.</p>
    </aside>
  );
}
