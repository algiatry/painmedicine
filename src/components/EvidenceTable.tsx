import { UNVERIFIED, trialUrl, type StudyTable, type EvidenceTable as Table } from "@/lib/evidence";

const link = "font-medium text-brand-strong underline underline-offset-2";
const COLUMNS = ["Option", "How it works", "Onset and tradeoffs", "Organ and interaction cautions", "FDA or trial status"];

function Unverified({ label }: { label?: string }) {
  return <span className="italic text-muted">{label && `${label}: `}{label ? UNVERIFIED.toLowerCase() : UNVERIFIED}</span>;
}

/** Two related facts in one cell. Each missing one is named, never dropped. */
function Pair({ items }: { items: [string, string | null, { label: string; url: string }?][] }) {
  return items.map(([label, value, source]) => (
    <p key={label} className="mb-2">
      {value ?? <Unverified label={label} />}
      {value && source && <> <a className={link} href={source.url} rel="noreferrer">{source.label}</a></>}
    </p>
  ));
}

export default function EvidenceTable({ table }: { table?: Table | StudyTable }) {
  if (!table) throw new Error("Missing evidenceTable");
  const { id, caption } = table;
  const studies = "kind" in table && table.kind === "studies";
  const columns = studies ? ["Study", "What it measured", "What to keep in mind", "Source"] : COLUMNS;
  return (
    <div className="my-6">
      <div role="region" aria-labelledby={id} tabIndex={0} className="overflow-x-auto rounded-xl border border-line bg-surface">
        <table data-evidence-table="" className="w-full min-w-[60rem] text-left text-base [overflow-wrap:normal]">
          <caption id={id} className="p-4 text-left font-semibold text-ink"><span className="sticky left-4 inline-block max-w-[70vw]">{caption}</span></caption>
          <thead className="bg-note text-note-ink">
            <tr>{columns.map(label => <th key={label} scope="col" className="p-3 align-bottom not-first:min-w-40">{label}</th>)}</tr>
          </thead>
          <tbody>
            {table.rows.map(row => "topic" in row ? (
              <tr key={row.topic} className="border-t border-line align-top">
                <th scope="row" className="p-3 text-ink">{row.topic}</th>
                <td className="p-3">{row.measure}</td>
                <td className="p-3">{row.limit}</td>
                <td className="p-3">
                  <a className={link} href={row.source} rel="noreferrer">
                    {row.source.startsWith("https://pubmed.ncbi.nlm.nih.gov/") ? "PMID " : ""}
                    {row.source.split("/").filter(Boolean).at(-1)}
                  </a>
                </td>
              </tr>
            ) : (
              <tr key={row.option} className="border-t border-line align-top">
                <th scope="row" className="p-3 text-ink">{row.option}</th>
                <td className="p-3">{row.mechanism ?? <Unverified />}</td>
                <td className="p-3"><Pair items={[["Onset", row.onset], ["Tradeoffs", row.tradeoffs, row.tradeoffsSource]]} /></td>
                <td className="p-3"><Pair items={[["Organ cautions", row.organ], ["Interactions", row.interactions]]} /></td>
                <td className="p-3">
                  {row.status ? (
                    <>
                      {row.status.label}{" "}
                      <a className={link} href={row.status.source.url} rel="noreferrer">{row.status.source.label}</a>
                      {row.status.trials && (
                        <ul className="mt-1">
                          {row.status.trials.map(trial => (
                            <li key={trial}><a className={link} href={trialUrl(trial)} rel="noreferrer">{trial}</a></li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : <Unverified />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!studies && <p className="mt-2 text-sm text-muted">
        “{UNVERIFIED}” means we have not confirmed that detail against a source. It does not mean there is no risk. Ask a pharmacist or your prescriber.
      </p>}
    </div>
  );
}
