import GlossaryExplorer from "./GlossaryExplorer";
import PainResponseFigure from "@/components/science/PainResponseFigure";
import JsonLd from "@/components/JsonLd";
import { definedTermSet, jsonLdGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { GLOSSARY, GLOSSARY_LICENSE, termSlug } from "@/lib/glossary";

export const metadata = pageMetadata({
  title: "Pain Terms Explained in Plain Language",
  description:
    "Look up pain terms from allodynia to spinal cord stimulation. Find plain-language definitions and links to guides that explain each topic.",
  path: "/glossary",
});

export default function GlossaryPage() {
  return (
    <article>
      <JsonLd
        data={jsonLdGraph(
          definedTermSet(
            "/glossary",
            "Pain Medicine Glossary",
            // anchor = the id GlossaryExplorer renders on each <details>.
            GLOSSARY.map((t) => ({ name: t.term, description: t.definition, anchor: termSlug(t.term) })),
            GLOSSARY_LICENSE.url,
          ),
        )}
      />
      <GlossaryExplorer comparison={<PainResponseFigure />} />
      <p className="mx-auto max-w-3xl px-6 py-10 text-sm text-subtle">
        Definitions here are educational and simplified. They are not a
        substitute for a conversation with a qualified clinician about your own
        situation. Every term is a file in our{" "}
        <a
          href="https://github.com/algiatry/painmedicine/tree/main/glossary"
          rel="noreferrer"
          className="text-brand-strong underline underline-offset-4"
        >
          open glossary
        </a>
        , with its sources and a record of what changed. Corrections are welcome
        there. You may copy and adapt the definitions, with credit, under{" "}
        <a
          href={GLOSSARY_LICENSE.url}
          rel="license noreferrer"
          className="text-brand-strong underline underline-offset-4"
        >
          {GLOSSARY_LICENSE.name}
        </a>
        .
      </p>
    </article>
  );
}
