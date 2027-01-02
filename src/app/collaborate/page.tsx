import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Research and Professional Collaboration",
  description:
    "Explore research, scientific, educational and clinical collaboration with PainMedicine.com. Find clear project scopes, contribution pathways and a concise inquiry guide.",
  path: "/collaborate",
});

const linkClass = "text-brand underline underline-offset-2";
const inquirySubject = "Professional collaboration — PainMedicine.com";
const inquiryBody = [
  "Hello PainMedicine.com editorial team,",
  "",
  "I would like to explore a professional collaboration.",
  "",
  "Professional pathway (clinical review / scientific contribution / other):",
  "Area of expertise:",
  "Relevant credentials or experience:",
  "Project or topic of interest:",
  "Potential contribution or deliverable:",
  "Public professional profile or relevant work:",
  "Potential conflicts or relevant interests:",
  "",
  "I understand that clinical review and scientific contribution are distinct roles, and that no affiliation or public attribution is implied without agreement.",
].join("\n");
const inquiryHref = SITE.editorialEmail
  ? `mailto:${SITE.editorialEmail}?subject=${encodeURIComponent(inquirySubject)}&body=${encodeURIComponent(inquiryBody)}`
  : "";

export default function CollaboratePage() {
  const trail = breadcrumbTrail({
    segments: ["collaborate"],
    currentLabel: "Professional collaboration",
  });

  return (
    <article className="editorial-shell space-y-10">
      <JsonLd data={jsonLdGraph(breadcrumbList(trail))} />
      <Breadcrumbs trail={trail} />

      <header className="editorial-header space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-strong">
          PainMedicine.com · Professional network
        </p>
        <h1 className="editorial-title">Good science is a collaborative effort.</h1>
        <p className="max-w-3xl text-lg text-body">
          PainMedicine.com is an independent educational resource for people
          trying to understand pain, treatment options and the science behind
          them. We welcome thoughtful collaboration with clinicians, researchers
          and educators who care about clear, evidence-led communication.
        </p>
        <p className="max-w-3xl text-body">
          This is an invitation to explore a working relationship—not a claim
          that a medical board, institutional affiliation or formal advisory
          panel already exists.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
          <a href="#start" className="font-semibold text-brand-strong underline underline-offset-4">
            Start a project conversation
          </a>
          <Link href="/resources" className="font-semibold text-brand-strong underline underline-offset-4">
            Explore professional resources
          </Link>
        </div>
      </header>

      <section aria-labelledby="pathways-heading" className="space-y-5">
        <div className="space-y-2">
          <h2 id="pathways-heading" className="text-2xl font-bold tracking-tight text-ink">
            Two distinct ways to contribute
          </h2>
          <p className="text-body">
            Clinical sign-off and scientific contribution serve different
            purposes. We keep their responsibilities, credentials and public
            attribution separate.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-lg border border-line bg-surface p-5 shadow-card space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">
              Clinical review
            </p>
            <h3 className="text-xl font-semibold text-ink">For qualified clinicians</h3>
            <p className="text-body">
              Board-certified physicians in pain medicine and related
              specialties, plus clinical pharmacists for medication content,
              can explore the medical-review role.
            </p>
            <ul className="list-disc space-y-1 pl-5 text-body">
              <li>Review drafted, sourced educational guides for clinical accuracy.</li>
              <li>Work remotely, asynchronously and within an agreed scope.</li>
              <li>Receive a public byline only after verification, review and consent.</li>
              <li>Agree scope and compensation in writing before work begins.</li>
            </ul>
            <Link href="/reviewers#join" className={linkClass}>
              Review the clinical role and process
            </Link>
          </section>

          <section className="rounded-lg border border-line bg-surface p-5 shadow-card space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">
              Scientific and educational collaboration
            </p>
            <h3 className="text-xl font-semibold text-ink">For researchers and educators</h3>
            <p className="text-body">
              PhD researchers, DPTs, scientific writers, medical educators and
              other subject-matter experts may be a fit for carefully scoped
              projects that improve how complex pain science is explained.
            </p>
            <ul className="list-disc space-y-1 pl-5 text-body">
              <li>Research-literature synthesis and source verification.</li>
              <li>Scientific explainers, diagrams and educational resources.</li>
              <li>Topic dossiers and research brief development.</li>
              <li>Methodology, terminology and accessibility review.</li>
            </ul>
            <p className="text-sm text-muted">
              Scientific contributors do not provide clinical sign-off unless
              they separately meet the site&rsquo;s clinical reviewer criteria and
              complete that verification process.
            </p>
          </section>
        </div>
      </section>

      <section aria-labelledby="working-heading" className="space-y-4">
        <h2 id="working-heading" className="text-2xl font-bold tracking-tight text-ink">
          A clear, bounded working relationship
        </h2>
        <ol className="list-decimal space-y-3 pl-6 text-body">
          <li>
            <strong>Start with your area of expertise.</strong> Identify the
            subject, relevant credentials or experience, and the kind of work
            you would like to explore.
          </li>
          <li>
            <strong>Define the assignment.</strong> We agree on the deliverable,
            sources, editorial boundaries, timeline and review responsibilities
            before work starts.
          </li>
          <li>
            <strong>Set the terms.</strong> Compensation, attribution,
            permissions, conflicts of interest and any use of your name or
            affiliation are documented in writing.
          </li>
          <li>
            <strong>Publish transparently.</strong> Any public credit reflects
            the contribution actually made and is published only with consent.
            Clinical review labels are reserved for verified clinician
            sign-off.
          </li>
        </ol>
      </section>

      <section aria-labelledby="standards-heading" className="space-y-4">
        <h2 id="standards-heading" className="text-2xl font-bold tracking-tight text-ink">
          The standards stay visible
        </h2>
        <ul className="list-disc space-y-2 pl-6 text-body">
          <li>Claims should be traceable to credible sources, with uncertainty stated plainly.</li>
          <li>Contributors disclose relevant conflicts of interest.</li>
          <li>No contributor is presented as endorsing the site or its content without explicit permission.</li>
          <li>The site is educational; collaboration does not create a clinical service or patient relationship.</li>
          <li>Patient-identifiable information is not accepted through professional inquiries.</li>
        </ul>
        <p className="text-body">
          Read the <Link href="/about" className={linkClass}>editorial policy</Link>{" "}
          and <Link href="/medical-disclaimer" className={linkClass}>medical disclaimer</Link>{" "}
          for the wider publishing boundaries.
        </p>
      </section>

      <section id="start" aria-labelledby="contact-heading" className="scroll-mt-28 rounded-lg border border-line bg-well p-5 sm:p-7 space-y-4">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">
          The first conversation
        </p>
        <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-ink">
          Bring a question, not a polished proposal.
        </h2>
        <p className="max-w-3xl text-body">
          A short introduction is enough. Tell us what you know, what you would
          like to help build and which professional pathway best describes your
          interest. We can define a practical first assignment together.
        </p>
        <div className="space-y-2">
          <h3 className="font-semibold text-ink">A useful introduction includes</h3>
          <ul className="list-disc space-y-1 pl-6 text-body">
            <li>Your professional area and relevant credentials or experience.</li>
            <li>A topic, research question or resource you would like to work on.</li>
            <li>The contribution you have in mind and a realistic availability window.</li>
            <li>A public professional profile or example of relevant work.</li>
            <li>Any relevant conflicts or interests.</li>
          </ul>
        </div>
        <p className="text-sm text-muted">
          The <Link href="/resources/collaboration-inquiry-brief.md" className={linkClass}>one-page inquiry brief</Link>{" "}
          provides a simple outline you can use before reaching out.
        </p>
        {SITE.editorialEmail ? (
          <a
            href={inquiryHref}
            className="inline-flex min-h-11 items-center rounded-md bg-brand-strong px-4 py-2 font-semibold text-white hover:underline"
          >
            Prepare a collaboration email
          </a>
        ) : (
          <p className="rounded-md border border-line bg-surface px-4 py-3 text-body">
            The professional contact inbox has not yet been configured, so
            inquiries are not being collected. The pathway and inquiry brief
            are available for planning; a monitored contact route will be
            published when it is ready.
          </p>
        )}
        <p className="text-xs text-muted">
          Do not send patient information, identity documents or sensitive
          personal records. A draft email opens in your own mail application;
          nothing is submitted by this website.
        </p>
      </section>
    </article>
  );
}
