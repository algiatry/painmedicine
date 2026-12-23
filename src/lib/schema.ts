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
/* jsonLdGraph). The Organization and WebSite nodes are declared only */
/* on the homepage; every other node points at them by @id.           */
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

/** The site's publisher. Declared once, on the homepage. */
export function organization(): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE.name,
    url: SITE.url,
    description: SITE.definition,
    logo: `${SITE.url}/icon-512.png`,
    image: `${SITE.url}/opengraph-image`,
    publishingPrinciples: `${SITE.url}/about`,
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
      ? { reviewedBy: personJsonLd(profile), lastReviewed: meta.review.reviewedAt }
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

/** schema.org Person for a reviewer profile (reviewedBy + /reviewers/[slug]). */
export function personJsonLd(r: Reviewer): JsonLdNode {
  return {
    "@type": "Person",
    "@id": `${SITE.url}/reviewers/${r.slug}#person`,
    name: r.name,
    honorificSuffix: r.credentials,
    jobTitle: r.headline,
    description: r.bio[0],
    url: `${SITE.url}/reviewers/${r.slug}`,
    ...(r.photo ? { image: `${SITE.url}${r.photo}` } : {}),
    ...(r.affiliations?.length
      ? { affiliation: r.affiliations.map((name) => ({ "@type": "Organization", name })) }
      : {}),
    ...(r.npi
      ? { identifier: { "@type": "PropertyValue", propertyID: "NPI", value: r.npi } }
      : {}),
    sameAs: r.sameAs,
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
