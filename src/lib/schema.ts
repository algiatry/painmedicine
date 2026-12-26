import { SITE } from "./site";
import { getReviewer, isEditorialDate, type Reviewer } from "./reviewers";

/**
 * Review status gates how a page presents its credibility.
 *
 * - "draft" / "pending-review": incomplete or clinical content held for
 *   review. Renders the in-review notice; carries NO reviewer byline.
 * - "sourced": full educational content built from cited primary sources
 *   (IASP, NIH, WHO, Cochrane, peer-reviewed literature) that makes no
 *   individualized clinical recommendation. Publishes with an HONEST byline
 *   ("not yet medically reviewed – written from primary sources"),
 *   never a fabricated "reviewed by" credit.
 * - "reviewed": a named credentialed reviewer has signed off. ONLY then may a
 *   reviewer byline appear. See CONTENT-TEMPLATE.md.
 *
 * Clinical guidance (condition/treatment/opioid pages) stays held until
 * reviewer credentials are confirmed.
 */
export type ReviewStatus = "draft" | "pending-review" | "sourced" | "reviewed";

/**
 * A page's review record. `reviewer` is a slug into REVIEWERS
 * (src/lib/reviewers.ts) – the profile owns the name and credentials so a
 * byline can never drift from the verified record.
 */
export type PageReview = {
  reviewer: string;
  /** ISO date of sign-off. */
  reviewedAt: string;
  /** ISO date the next review is due; defaults to policy (see reviewers.ts). */
  reviewDue?: string;
  /** Public, one-sentence "what changed in review" note. */
  note?: string;
};

/** Keep the visible byline, profile listings and structured data in sync. */
export function verifiedReviewer(status: ReviewStatus, review?: PageReview) {
  if (status !== "reviewed" || !review || !isEditorialDate(review.reviewedAt)) return;
  if (review.reviewedAt > new Date().toISOString().slice(0, 10)) return;
  const profile = getReviewer(review.reviewer);
  if (profile?.name.trim() && profile.credentials.trim()) return profile;
}

export type PageMeta = {
  slug: string;
  title: string;
  /** Optional <title>-only override for query capture; the H1 stays `title`. */
  seoTitle?: string;
  description: string;
  status: ReviewStatus;
  review?: PageReview;
  lastUpdated: string; // ISO date
  /**
   * ISO date this page was first published to the public site — set BY THE
   * EDITOR when the page actually goes live, never derived from git history or
   * the repo-import commit. Optional and omitted until a real editorial
   * publish date is confirmed; `datePublished` is emitted only when it is
   * present (it is NOT a fallback for, or the same as, `lastUpdated`).
   */
  publishedAt?: string;
};

/* ------------------------------------------------------------------ */
/* Structured data (JSON-LD)                                           */
/*                                                                    */
/* Every page emits ONE <JsonLd> holding a single @graph (see         */
/* jsonLdGraph). The homepage declares the full Organization and      */
/* WebSite. Medical pages repeat a short Organization node so author  */
/* and publisher resolve without fetching another page.               */
/* ------------------------------------------------------------------ */

export const ORGANIZATION_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;
const ORG_REF = { "@id": ORGANIZATION_ID } as const;
const SITE_REF = { "@id": WEBSITE_ID } as const;

/** A JSON-LD node without @context; jsonLdGraph() adds it once. */
export type JsonLdNode = { "@type": string; "@id"?: string } & Record<string, unknown>;

const abs = (path: string) => `${SITE.url}${path === "/" ? "/" : path}`;

/** Wrap nodes in a single @graph document. Falsy entries are dropped. */
export function jsonLdGraph(...nodes: (JsonLdNode | false | null | undefined)[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter((n): n is JsonLdNode => Boolean(n)),
  };
}

/** The publisher as shown on every page: name, logo and editorial policy link. */
export function publisher(): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/icon-512.png`,
    publishingPrinciples: `${SITE.url}/about#editorial-policy`,
  };
}

/** Full node for the homepage, where SITE.definition is rendered. */
export function organization(): JsonLdNode {
  return {
    ...publisher(),
    description: SITE.definition,
    image: `${SITE.url}/opengraph-image`,
  };
}

/**
 * WebSite node. Declares the canonical site name (and a shorter
 * alternateName), links the site to its publishing Organization, and
 * advertises the server-rendered /search?q= page via a SearchAction.
 * Declared once, on the homepage.
 */
export function website(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en-US",
    publisher: ORG_REF,
    about: { "@type": "Thing", name: "Pain medicine" },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * "PainMedicine" is not a member of schema.org's MedicalSpecialty
 * enumeration, so it is expressed as a typed MedicalSpecialty node rather
 * than an (invalid) https://schema.org/PainMedicine enumeration IRI.
 */
export const PAIN_MEDICINE_SPECIALTY = {
  "@type": "MedicalSpecialty",
  name: "Pain Medicine",
  alternateName: "PainMedicine",
} as const;

/** Hubs whose pages carry the MedicalWebPage graph, and what they are about. */
const HUB_SUBJECT: Record<string, "MedicalCondition" | "MedicalTherapy"> = {
  conditions: "MedicalCondition",
  "understanding-pain": "MedicalCondition",
  "what-is-pain-medicine": "MedicalCondition",
  treatments: "MedicalTherapy",
  "future-of-pain-medicine": "MedicalTherapy",
};

/**
 * The `about` entity for a page in a medical hub. Condition and treatment
 * guides are about the thing they are named for; hub landing pages and the
 * science/specialty guides are about pain itself (a MedicalCondition).
 */
export function aboutFor(hub: string, name: string, isHubPage = false) {
  const type = HUB_SUBJECT[hub];
  if (!type) return undefined;
  if (isHubPage || hub === "understanding-pain" || hub === "what-is-pain-medicine") {
    return type === "MedicalTherapy"
      ? { "@type": "MedicalTherapy", name: "Pain management" }
      : { "@type": "MedicalCondition", name: "Pain" };
  }
  return { "@type": type, name };
}

/**
 * What a guide is about when its hub alone gives the wrong type. Every string
 * here must be visible on that guide (scripts/check-rendered.py verifies it).
 * Leave approval status out unless the guide states it with a source.
 */
type EntityFacts = {
  "@type": "Drug" | "MedicalCondition";
  name: string;
  proprietaryName?: string;
  alternateName?: string;
  mechanismOfAction?: string;
  legalStatus?: string;
};

const GUIDE_ENTITIES: Record<string, EntityFacts> = {
  "/treatments/suzetrigine": {
    "@type": "Drug", name: "Suzetrigine", proprietaryName: "Journavx", alternateName: "VX-548",
    mechanismOfAction: "Blocks the NaV1.8 sodium channel on peripheral pain nerves.",
    legalStatus: "FDA-approved for moderate-to-severe acute pain in adults (January 2025).",
  },
  "/treatments/ketamine": { "@type": "Drug", name: "Ketamine" },
  "/treatments/buprenorphine-for-pain": { "@type": "Drug", name: "Buprenorphine" },
  "/future-of-pain-medicine/vx-993": { "@type": "Drug", name: "VX-993" },
  "/future-of-pain-medicine/cebranopadol": { "@type": "Drug", name: "Cebranopadol" },
  "/treatments/piriformis-syndrome": { "@type": "MedicalCondition", name: "Piriformis syndrome" },
};

/** Guides about reading or comparing evidence, rather than about one therapy. */
const TOPIC_GUIDES = new Set([
  "/future-of-pain-medicine/reading-clinical-trials",
  "/future-of-pain-medicine/pipeline",
  "/treatments/comparing-your-options",
]);

/**
 * The page's main entity, or undefined for guides about pain in general
 * (those keep a plain `about`). Pair with medicalWebPage({ mainEntity }).
 */
export function guideEntity(hub: string, slug: string, title: string): JsonLdNode | undefined {
  const path = `/${hub}/${slug}`;
  const id = `${abs(path)}#entity`;
  const facts = GUIDE_ENTITIES[path];
  if (facts) return { "@id": id, ...facts };
  if (TOPIC_GUIDES.has(path)) return undefined;
  if (hub === "conditions") return { "@type": "MedicalCondition", "@id": id, name: title };
  if (hub === "treatments") return { "@type": "MedicalTherapy", "@id": id, name: title };
  return undefined;
}

export type TrialRecord = {
  id: string;
  title: string;
  subject: string;
  condition: string;
  phase: string;
  status: "Completed" | "Suspended" | "Recruiting" | "Active, not recruiting";
  question: string;
  url: string;
};

/**
 * One registry record. schema.org has no trial phase property, so the phase
 * goes in disambiguatingDescription; `code` is its documented home for a
 * ClinicalTrials.gov identifier.
 */
export function medicalTrial(path: string, trial: TrialRecord): JsonLdNode {
  return {
    "@type": "MedicalTrial",
    "@id": `${abs(path)}#${trial.id}`,
    name: trial.title,
    description: trial.question,
    disambiguatingDescription: `Phase ${trial.phase}`,
    code: { "@type": "MedicalCode", codeValue: trial.id, codingSystem: "ClinicalTrials.gov" },
    status: `https://schema.org/${trial.status === "Active, not recruiting" ? "ActiveNotRecruiting" : trial.status}`,
    healthCondition: { "@type": "MedicalCondition", name: trial.condition },
    studySubject: { "@type": "MedicalEntity", name: trial.subject },
    url: `${abs(path)}#${trial.id}`,
    sameAs: trial.url,
  };
}

export type CitationSource = { title: string; url: string; source?: string };

export function medicalWebPage(meta: {
  title: string;
  description: string;
  path: string;
  lastUpdated: string;
  /** ISO editorial publish date; when present, emitted as `datePublished`. */
  publishedAt?: string;
  review?: PageReview;
  status: ReviewStatus;
  about?: JsonLdNode | { "@type": string; name: string };
  /** Nodes in the same graph that this page is mainly about. */
  mainEntity?: JsonLdNode[];
  citations?: CitationSource[];
  /** Emit `breadcrumb` → `${url}#breadcrumb` (pair with breadcrumbList). */
  breadcrumb?: boolean;
}) {
  const url = abs(meta.path);
  // lastReviewed / reviewedBy are emitted ONLY for a verified medical review
  // (see verifiedReviewer). "sourced" pages are not medically reviewed and
  // must not claim a review date in structured data either.
  const profile = verifiedReviewer(meta.status, meta.review);
  return {
    "@type": "MedicalWebPage",
    "@id": `${url}#webpage`,
    url,
    name: meta.title,
    headline: meta.title,
    description: meta.description,
    mainEntityOfPage: url,
    inLanguage: "en-US",
    ...(meta.publishedAt ? { datePublished: meta.publishedAt } : {}),
    dateModified: meta.lastUpdated,
    isPartOf: SITE_REF,
    author: ORG_REF,
    publisher: ORG_REF,
    specialty: PAIN_MEDICINE_SPECIALTY,
    ...(meta.about ? { about: meta.about } : {}),
    ...(meta.mainEntity?.length
      ? { mainEntity: meta.mainEntity.map(refTo), ...(meta.about ? {} : { about: meta.mainEntity.map(refTo) }) }
      : {}),
    ...(meta.breadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...(meta.citations?.length
      ? {
          citation: meta.citations.map((c) => ({
            "@type": "CreativeWork",
            name: c.title,
            url: c.url,
          })),
        }
      : {}),
    ...(meta.review && profile
      ? { reviewedBy: { "@id": personId(profile) }, lastReviewed: meta.review.reviewedAt }
      : {}),
  };
}

export function article(meta: {
  title: string;
  description: string;
  path: string;
  lastUpdated: string;
  publishedAt?: string;
}): JsonLdNode {
  const url = abs(meta.path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: meta.title,
    description: meta.description,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage: "en-US",
    ...(meta.publishedAt ? { datePublished: meta.publishedAt } : {}),
    dateModified: meta.lastUpdated,
    isPartOf: SITE_REF,
    author: ORG_REF,
    publisher: ORG_REF,
  };
}

/**
 * The complete graph for a medical page. Every template and test builds its
 * JSON-LD here, so the reviewer node appears exactly when the byline does.
 */
export function medicalPageGraph(
  page: Omit<Parameters<typeof medicalWebPage>[0], "mainEntity" | "breadcrumb">,
  { trail, entities = [], faqs = [], extra }: {
    trail?: { name: string; path: string }[];
    entities?: JsonLdNode[];
    faqs?: { question: string; answer: string }[];
    extra?: JsonLdNode | false;
  } = {},
) {
  const reviewer = verifiedReviewer(page.status, page.review);
  return jsonLdGraph(
    medicalWebPage({ ...page, mainEntity: entities, breadcrumb: Boolean(trail) }),
    publisher(),
    ...entities,
    reviewer && reviewerNode(reviewer),
    trail && breadcrumbList(trail),
    faqs.length > 0 && faqPage(page.path, faqs),
    extra,
  );
}

const refTo = (node: JsonLdNode) => ({ "@id": node["@id"] });
const personId = (r: Reviewer) => `${SITE.url}/reviewers/${r.slug}#person`;

/** Who reviewed a guide. The bio, photo and NPI stay on the profile that shows them. */
export function reviewerNode(r: Reviewer): JsonLdNode {
  return {
    "@type": "Person",
    "@id": personId(r),
    name: r.name,
    honorificSuffix: r.credentials,
    url: `${SITE.url}/reviewers/${r.slug}`,
    ...(r.affiliations?.length
      ? { affiliation: r.affiliations.map((name) => ({ "@type": "Organization", name })) }
      : {}),
    ...(r.sameAs.length ? { sameAs: r.sameAs } : {}),
  };
}

/** Full schema.org Person for the profile page, /reviewers/[slug]. */
export function personJsonLd(r: Reviewer): JsonLdNode {
  return {
    ...reviewerNode(r),
    jobTitle: r.headline,
    ...(r.bio.length ? { description: r.bio[0] } : {}),
    ...(r.photo ? { image: `${SITE.url}${r.photo}` } : {}),
    ...(r.npi
      ? { identifier: { "@type": "PropertyValue", propertyID: "NPI", value: r.npi } }
      : {}),
  };
}

/** BreadcrumbList; @id is `${last item url}#breadcrumb`. */
export function breadcrumbList(items: { name: string; path: string }[]): JsonLdNode {
  const last = items[items.length - 1];
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(last.path)}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

/**
 * FAQPage built from the Q&A text the page actually renders. Pass the same
 * array the template maps over – never questions that are not visible.
 */
export function faqPage(path: string, faqs: { question: string; answer: string }[]): JsonLdNode {
  const url = abs(path);
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    isPartOf: { "@id": `${url}#webpage` },
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** DefinedTermSet; each term's @id is `${url}#${anchor}` (its on-page anchor). */
export function definedTermSet(
  path: string,
  name: string,
  terms: { name: string; description: string; anchor: string }[],
  license?: string,
): JsonLdNode {
  const url = abs(path);
  const setId = `${url}#termset`;
  return {
    "@type": "DefinedTermSet",
    "@id": setId,
    name,
    url,
    isPartOf: SITE_REF,
    publisher: ORG_REF,
    ...(license ? { license } : {}),
    hasDefinedTerm: terms.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${url}#${t.anchor}`,
      name: t.name,
      description: t.description,
      url: `${url}#${t.anchor}`,
      inDefinedTermSet: { "@id": setId },
    })),
  };
}
