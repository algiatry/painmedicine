import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";
import PublicationEvidenceGraph from "../PublicationEvidenceGraph";

export const metadata = pageMetadata({
  title: "Trial-to-Publication Evidence Graph",
  description: "Explore publication citations listed in ClinicalTrials.gov neuromodulation trial records, with explicit relationship labels and source provenance.",
  path: "/trial-registry/evidence-graph",
});

export default function TrialPublicationEvidenceGraphPage() {
  const trail = breadcrumbTrail({ segments: ["trial-registry", "evidence-graph"], currentLabel: "Trial-to-publication evidence graph" });
  return (
    <article className="editorial-shell space-y-9">
      <JsonLd data={jsonLdGraph(breadcrumbList(trail))} />
      <Breadcrumbs trail={trail} />
      <header className="editorial-header space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-strong">Research index · Publication relationships</p>
        <h1 className="editorial-title">From trial registration to the published record.</h1>
        <p className="max-w-3xl text-lg text-body">A relationship explorer connecting neuromodulation trial records to citations listed in ClinicalTrials.gov.</p>
        <p className="max-w-3xl text-body">The graph distinguishes references marked by the registry as reporting study results from other related citations. It does not infer a publication relationship from title similarity.</p>
        <Link href="/trial-registry" className="inline-block text-sm font-semibold text-brand-strong underline underline-offset-4">Return to the trial registry</Link>
      </header>
      <PublicationEvidenceGraph />
    </article>
  );
}
