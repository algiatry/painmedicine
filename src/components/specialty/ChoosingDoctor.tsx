import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function ChoosingDoctor() {
  return (
    <div>
      <H2 id="start">Who should I call first?</H2>
      <P>
        If you think you have a medical emergency, call your local emergency
        number now. Check the{" "}
        <Link className={link} href="/conditions#urgent-care">urgent warning signs</Link>{" "}
        before waiting for a routine referral.
      </P>
      <P>
        For a new or unexplained pain, a primary care clinician can review
        your symptoms, examine you and coordinate next steps. If you already
        have a care team for the condition, ask who handles changes between
        visits. You can ask for help before pain becomes chronic.
      </P>

      <H2 id="specialties">Which specialist fits my question?</H2>
      <P>
        The same symptom can lead to different appointments. For example,
        someone with knee pain might want to know whether inflammation is
        involved, how to walk farther or whether surgery could help. Start
        with the question you most want answered.
      </P>
      <dl className="my-6 space-y-6">
        {[
          ["Could inflammation explain my swollen joints?", "Rheumatologist",
            "Evaluates inflammatory and autoimmune conditions affecting joints and other tissues. Mention which joints swell and how long morning stiffness lasts."],
          ["Why are my feet burning or going numb?", "Neurologist",
            "Evaluates the brain, spinal cord and nerves. A neurologist can investigate possible nerve damage and decide whether nerve testing would help."],
          ["How can I get back to work or walking?", "Physiatrist",
            "A physical medicine and rehabilitation physician focuses on function. They can coordinate a rehabilitation plan for muscle, joint or nerve problems with physical and occupational therapists."],
          ["Does this joint injury need a surgical opinion?", "Orthopedic specialist",
            "Assesses bones, joints, tendons and ligaments. An orthopedic consultation can cover both surgical and nonsurgical options."],
          ["What else can help when pain still limits daily life?", "Pain medicine physician",
            "Reviews possible causes, previous treatments and goals. Depending on the practice, care may include medication review, rehabilitation, psychological support or procedures."],
        ].map(([question, role, detail]) => (
          <div key={role} className="border-l-2 border-brand-strong pl-4">
            <dt className="font-semibold text-ink">{question}</dt>
            <dd className="mt-1 leading-relaxed"><strong>{role}.</strong> {detail}</dd>
          </div>
        ))}
      </dl>
      <P>
        These roles overlap. A physiatrist or neurologist can also train in
        pain medicine. Ask a clinic which services it offers and whether
        it provides a one-time opinion or ongoing care. You can also{" "}
        <Link className={link} href="/find-help#certified">check a pain physician’s credentials</Link>.
      </P>

      <P>
        If you are considering pain medicine, see{" "}
        <Link className={link} href="/what-is-pain-medicine/what-does-a-pain-management-doctor-do">
          how a pain doctor evaluates symptoms and plans treatment
        </Link>.
      </P>

      <P>
        Unsure whether to ask now? See{" "}
        <Link className={link} href="/what-is-pain-medicine/when-to-see-a-pain-specialist">
          when to discuss a pain specialist referral
        </Link>.
      </P>

      <H2 id="referral">Do I need a referral?</H2>
      <P>
        In the United States, check with both your health plan and the
        specialist’s office. A <strong>referral</strong> is a request from
        your primary care clinician to see a specialist or get a service.
        Some plans require one. The clinic may also need records before
        scheduling.
      </P>
      <P>
        <strong>Prior authorization</strong> is a separate approval from
        your health plan that may be required for a particular service.
        Ask whether the clinician and location are in network, whether the
        visit needs a referral or approval, and what you may owe. If a
        procedure comes up later, check coverage for that separately.
      </P>

      <H2 id="request">How do I ask for a referral?</H2>
      <P>
        Try describing one activity you want to regain and what you have
        tried. For example, “I still have to stop halfway to the bus after
        six weeks of therapy. Could a rehabilitation physician help us
        adjust the plan? What would you want them to assess?”
      </P>
      <P>
        If your clinician recommends another step first, ask when you will
        review progress and what would change the referral decision. Bring
        your reports even if{" "}
        <Link className={link} href="/understanding-pain/pain-despite-normal-tests">your tests came back normal</Link>.
      </P>

      <H2 id="waiting">Who handles my care while I wait?</H2>
      <P>
        Confirm who will send the referral, who will contact you and when
        to follow up if you hear nothing. Ask who will review new symptoms,
        manage prescriptions and explain the specialist’s recommendations.
        Contact your care team sooner if your symptoms change.
      </P>
      <P>
        Use the <Link className={link} href="/visit-checklist">visit checklist</Link>{" "}
        to organize your medicines, previous treatments and goals. If you
        are heading to a pain clinic, see{" "}
        <Link className={link} href="/what-is-pain-medicine/your-first-visit">what to expect at the first visit</Link>.
      </P>
    </div>
  );
}
