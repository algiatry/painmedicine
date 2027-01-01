/**
 * Flesch-Kincaid grade for a guide's typed answers and component prose.
 * An estimate: it counts vowel groups as syllables, so use it to compare pages
 * and spot drift, not as an exact score.
 */

/** Warn above this. The editorial target is about grade 8. */
export const GRADE_WARN = 12;

const ENTITIES: Record<string, string> = {
  "&rsquo;": "’", "&lsquo;": "‘", "&ldquo;": "“", "&rdquo;": "”", "&amp;": "&", "&nbsp;": " ",
};

/** Readable text inside <P> blocks and list-item fragments of a component. */
export function proseSentences(source: string): string[] {
  const blocks = [...source.matchAll(/<P>([\s\S]*?)<\/P>|<>([\s\S]*?)<\/>/g)];
  return blocks.map((m) =>
    (m[1] ?? m[2])
      .replace(/\{\s*"([^"]*)"\s*\}/g, "$1")
      .replace(/<[^>]+>/g, "")
      .replace(/\{[^}]*\}/g, " ")
      .replace(/&\w+;/g, (e) => ENTITIES[e] ?? " ")
      .replace(/\s+/g, " ")
      .trim()
  ).filter((t) => /[.?!]["”’]?$/.test(t));
}

function syllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  const groups = w.match(/[aeiouy]+/g)?.length ?? 0;
  return Math.max(1, w.endsWith("e") && !w.endsWith("le") ? groups - 1 : groups);
}

export function readingGrade(passages: string[]): number {
  const sentences = passages.flatMap((p) => p.split(/(?<=[.?!]["”’]?)\s+(?=[A-Z“"])/)).filter((s) => /[a-z]/i.test(s));
  const words = sentences.flatMap((s) => s.match(/[A-Za-z][A-Za-z'’-]*/g) ?? []);
  if (!words.length) return 0;
  const syllableCount = words.reduce((n, w) => n + syllables(w), 0);
  return 0.39 * (words.length / sentences.length) + 11.8 * (syllableCount / words.length) - 15.59;
}
