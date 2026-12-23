import terms from "./glossaryTerms.json";

/**
 * Plain-language glossary of pain terms. The terms live in glossary/*.md, one
 * file each, with sources and version history. Edit those, then run
 * `npm run glossary` to regenerate glossaryTerms.json. `href` links a term to
 * the page that covers it in depth.
 */
export type GlossaryTerm = {
  term: string;
  definition: string;
  /** Optional internal link to the page that explains this term in depth. */
  href?: string;
};

export const GLOSSARY: GlossaryTerm[] = terms;

/** Covers the glossary text only. The full license is in glossary/LICENSE. */
export const GLOSSARY_LICENSE = {
  name: "CC BY 4.0",
  url: "https://creativecommons.org/licenses/by/4.0/",
} as const;

/** The term's file in the open glossary: its sources and version history. */
export function termSourceUrl(slug: string): string {
  return `https://github.com/algiatry/painmedicine/blob/main/glossary/${slug}.md`;
}

/** Groups terms by their uppercase first letter, in alphabetical order. */
export function glossaryByLetter(): { letter: string; terms: GlossaryTerm[] }[] {
  const groups = new Map<string, GlossaryTerm[]>();
  for (const entry of GLOSSARY) {
    const letter = entry.term[0].toUpperCase();
    const bucket = groups.get(letter);
    if (bucket) bucket.push(entry);
    else groups.set(letter, [entry]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([letter, terms]) => ({ letter, terms }));
}

/** A stable id/anchor for a term. */
export function termSlug(term: string): string {
  return term
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
