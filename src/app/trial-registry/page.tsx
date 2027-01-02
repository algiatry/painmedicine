import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";
import TrialRegistryExplorer from "./TrialRegistryExplorer";

export const metadata = pageMetadata({
  title: "Neuromodulation Trial Registry",
  description: "Explore registered clinical research in spinal cord stimulation, dorsal root ganglion stimulation and peripheral nerve stimulation, with study design and source provenance.",
  path: "/trial-registry",
});

export default function TrialRegistryPage() {
  const trail = breadcrumbTrail({ segments: ["trial-registry"], currentLabel: "Neuromodulation trial registry" });
  return (
    <article className="editorial-shell space-y-9">
      <JsonLd data={jsonLdGraph(breadcrumbList(trail))} />
      <Breadcrumbs trail={trail} />
      <header className="editorial-header space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-strong">Research index · Registry explorer</p>
        <h1 className="editorial-title">The Neuromodulation Trial Registry</h1>
        <p className="max-w-3xl text-lg text-body">A searchable view of registered clinical research involving spinal cord stimulation, dorsal root ganglion stimulation and peripheral nerve stimulation.</p>
        <p className="max-w-3xl text-body">Explore study records by platform, design and recruitment status. Each record links directly to ClinicalTrials.gov. The registry is a discovery and tracking tool, not an evidence rating or treatment recommendation.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className="font-semibold text-brand-strong underline underline-offset-4" href="https://clinicaltrials.gov/" target="_blank" rel="noreferrer">ClinicalTrials.gov</a>
          <Link className="font-semibold text-brand-strong underline underline-offset-4" href="/research-dossiers/neuromodulation">Read the neuromodulation evidence dossier</Link>
          <Link className="font-semibold text-brand-strong underline underline-offset-4" href="/trial-registry/evidence-graph">Explore trial-to-publication relationships</Link>
          <Link className="font-semibold text-brand-strong underline underline-offset-4" href="/trial-registry/change-ledger">View observed research changes</Link>
          <a className="font-semibold text-brand-strong underline underline-offset-4" href="/resources/neuromodulation-trial-registry-methodology.md" download>Download methodology</a>
        </div>
      </header>
      <section aria-label="Trial registry explorer"><TrialRegistryExplorer /></section>
    </article>
  );
}
