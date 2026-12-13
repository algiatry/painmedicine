import GlossaryExplorer from "./GlossaryExplorer";
import PainResponseFigure from "@/components/science/PainResponseFigure";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { GLOSSARY, termSlug } from "@/lib/glossary";

export const metadata = pageMetadata({
  title: "Pain Terms Explained in Plain Language",
  description:
    "Look up pain terms from allodynia to spinal cord stimulation. Find plain-language definitions and links to guides that explain each topic.",
  path: "/glossary",
});

function definedTermSetJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Pain Medicine Glossary",
    url: `${SITE.url}/glossary`,
    hasDefinedTerm: GLOSSARY.map((t) => ({
      "@type": "DefinedTerm",
      name: t.term,
      description: t.definition,
      url: `${SITE.url}/glossary#${termSlug(t.term)}`,
    })),
  };
}

export default function GlossaryPage() {
  return (
    <article>
      <JsonLd data={definedTermSetJsonLd()} />
      <GlossaryExplorer comparison={<PainResponseFigure />} />
      <p className="mx-auto max-w-3xl px-6 py-10 text-sm text-subtle">
        Definitions here are educational and simplified. They are not a
        substitute for a conversation with a qualified clinician about your own
        situation.
      </p>
    </article>
  );
}
