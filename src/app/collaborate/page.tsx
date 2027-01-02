import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Research and Professional Collaboration",
  description:
    "Explore research, scientific, educational and clinical collaboration with PainMedicine.com. Learn how contributors and medical reviewers work with the independent education site.",
  path: "/collaborate",
});

const linkClass = "text-brand underline underline-offset-2";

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

      <section aria-labelledby="contact-heading" className="rounded-lg border border-line bg-well p-5 sm:p-7 space-y-3">
        <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-ink">
          Start a professional conversation
        </h2>
        {SITE.editorialEmail ? (
          <>
            <p className="text-body">
              Send a short introduction with your professional area, the kind
              of contribution you have in mind and a link to a public
              professional profile or relevant work. Please do not include
              patient information or sensitive personal documents.
            </p>
            <a
              href={`mailto:${SITE.editorialEmail}?subject=${encodeURIComponent("Professional collaboration — PainMedicine.com")}`}
              className="inline-flex min-h-11 items-center rounded-md bg-brand-strong px-4 py-2 font-semibold text-white hover:underline"
            >
              Contact the editorial team
            </a>
          </>
        ) : (
          <p className="text-body">
            The professional contact inbox has not yet been configured. This
            page describes the collaboration pathways, but applications are
            not being collected here yet. We will publish a monitored contact
            route when it is ready; please do not send credentials, identity
            documents or patient information through public issue trackers.
          </p>
        )}
        <p className="text-sm text-muted">
          For clinical review specifically, see the{" "}
          <Link href="/reviewers" className={linkClass}>medical review process</Link>.
        </p>
      </section>
    </article>
  );
}
