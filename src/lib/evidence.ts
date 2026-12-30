/**
 * Optional structured blocks for guides (Article.answerFirst, Article.evidenceTable).
 * Copy only text the guide or its references already support. Use null for a
 * detail nobody has checked: the page says so and content-lint lists it.
 */
export type AnswerBlock = {
  /** Anchor of the H2 that asks the question. */
  id: string;
  question: string;
  /** 40-60 words, readable without the rest of the page. */
  answer: string;
  /** Phrases the answer must keep, such as "not approved". Missing ones fail lint. */
  requiredQualifiers?: string[];
};

export type EvidenceRow = {
  option: string;
  mechanism: string | null;
  onset: string | null;
  tradeoffs: string | null;
  /** Link study-specific observations separately from regulatory status. */
  tradeoffsSource?: { label: string; url: string };
  organ: string | null;
  interactions: string | null;
  /** FDA or trial status. Always give the source that establishes it. */
  status: { label: string; source: { label: string; url: string }; trials?: string[] } | null;
};

export type EvidenceTable = { id: string; caption: string; rows: EvidenceRow[] };

/** Compare study questions without implying a drug approval or a treatment recommendation. */
export type StudyTable = {
  kind: "studies";
  id: string;
  caption: string;
  rows: { topic: string; measure: string; limit: string; source: string }[];
};

export const ANSWER_WORDS = { min: 40, max: 60 };
export const UNVERIFIED = "Not yet verified";
export const trialUrl = (id: string) => `https://clinicaltrials.gov/study/${id}`;

/** The answer block for an H2. Throws so a typo cannot drop an answer silently. */
export function answerBlock(blocks: AnswerBlock[] | undefined, id: string): AnswerBlock {
  const block = blocks?.find(item => item.id === id);
  if (!block) throw new Error(`Missing answerFirst block: ${id}`);
  return block;
}

export function answerProblems({ answer, requiredQualifiers = [] }: AnswerBlock) {
  const words = answer.trim().split(/\s+/).length;
  return {
    length: words < ANSWER_WORDS.min || words > ANSWER_WORDS.max ? words : null,
    missing: requiredQualifiers.filter(text => !answer.toLowerCase().includes(text.toLowerCase())),
  };
}

/** Fields nobody has checked yet, for lint and the quarterly snapshot. */
export function unverifiedFields(row: EvidenceRow): string[] {
  return Object.entries(row).filter(([, value]) => value === null).map(([key]) => key);
}
