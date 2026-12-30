import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { H2, KeyTakeaways, P } from "@/components/science/Figure";
import { JournalSequence } from "@/components/science/JournalFigure";

function LevelsFigure() {
  return (
    <JournalSequence
      title="Where neuromodulation acts"
      description="The location of each stimulation technique, shown from the brain to the peripheral nerves."
      sources={figureSources.stimulationSites}
      caption="These techniques target different parts of the nervous system. The studies involved different conditions and devices. Their placement in this diagram does not rank their effectiveness."
      stages={[
        { name: "Brain", lines: ["Noninvasive rTMS", "Magnetic pulses through a scalp coil"] },
        { name: "Spinal cord", lines: ["Spinal cord stimulation (SCS)", "Includes 10 kHz and closed-loop systems"] },
        { name: "Dorsal root ganglion", lines: ["Targets a nerve cluster for focal pain", "CRPS is one example"] },
        { name: "Peripheral nerve", lines: ["Stimulates a specific nerve", "Close to the source of pain"] },
      ]}
    />
  );
}

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function Neuromodulation() {
  return (
    <div>
      <LevelsFigure />
      <KeyTakeaways
        items={[
          <>Start with the <strong>cause and location</strong> of your pain. Results for diabetic foot pain tell us little about back pain.</>,
          <>Check the <strong>comparison group</strong>. Usual care, an inactive device and another active implant answer different questions.</>,
          <>Decide what would make treatment worthwhile. Track <strong>sleep, walking and daily tasks</strong> alongside pain.</>,
        ]}
      />

      <H2 id="old-idea">What does a spinal cord stimulator do?</H2>
      <P>
        A thin wire called a lead delivers electrical pulses near the spinal
        cord to change how pain signals travel. Some settings cause tingling
        over the painful area. Others, including high-frequency stimulation
        at 10 kHz, can work without that sensation.
      </P>
      <P>
        For <Link className={link} href="/conditions/low-back-pain">low back pain</Link>,
        Adrian Traeger at the University of Sydney and colleagues found only
        one trial with a six-month placebo comparison in their 2023 Cochrane
        review. In 50 people, pain averaged 4 points lower on a 100-point scale
        with stimulation. The uncertainty ranged from 8.2 points better to
        0.2 points worse. The reviewers concluded that stimulation probably
        makes little or no difference to pain, function or quality of life
        compared with placebo at six months.
      </P>

      <H2 id="cant-feel">How much relief did people with diabetic nerve pain get?</H2>
      <P>
        Erika Petersen and colleagues in the US studied people with{" "}
        <Link className={link} href="/conditions/diabetic-neuropathy">painful diabetic neuropathy</Link>{" "}
        despite medication. At three months, success meant at least half the
        pain was gone and existing neurological problems had not worsened.
      </P>
      <dl className="my-5 space-y-3 rounded-xl border border-line bg-surface p-4">
        <div>
          <dt className="font-semibold text-ink">10 kHz stimulation plus medical care</dt>
          <dd>75 of 95 people (79%) met both goals.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Medical care alone</dt>
          <dd>5 of 94 people (5%) met both goals.</dd>
        </div>
      </dl>
      <P>
        Participants knew which treatment they received. Without a sham
        procedure, the trial could not separate the effect of the pulses
        from expectations and the extra care surrounding implantation.
      </P>
      <P>
        At two years, 90% of 142 people followed with a stimulator reported
        at least half their pain was gone. Sleep and quality of life also
        improved on average. By then, 58 people had switched from medical
        care alone to stimulation. That 90% describes people followed with
        implants, so it cannot predict the odds for everyone considering one.
      </P>

      <H2 id="precise">How do DRG and peripheral nerve stimulation differ?</H2>
      <P>
        <strong>Dorsal root ganglion (DRG) stimulation</strong> targets a cluster
        of nerve cell bodies near the spine. The ACCURATE trial enrolled 152
        people with lower limb <Link className={link} href="/conditions/crps">complex regional pain syndrome (CRPS)</Link>{" "}
        or causalgia, a form of nerve injury pain. At three months, 81% in
        the DRG group and 56% with conventional spinal cord stimulation met
        the trial goal of at least 50% pain relief without new neurological
        problems from stimulation. Quality of life improved more with DRG.
      </P>
      <P>
        <strong>Peripheral nerve stimulation (PNS)</strong> places a lead
        near a nerve farther from the spine. In a small study after lower
        limb amputation, 7 of 12 people receiving stimulation reported at least
        50% less pain over the first four weeks, compared with 2 of 14 receiving
        placebo. Two participants were excluded from the analysis. These small
        numbers leave considerable uncertainty about the size of the benefit.
      </P>

      <H2 id="no-surgery">Can brain stimulation help without an implant?</H2>
      <P>
        Repetitive transcranial magnetic stimulation (rTMS) uses a coil
        against the scalp. In France, Nadine Attal and colleagues studied
        peripheral nerve pain over 15 sessions in 22 weeks. Stimulating the
        motor cortex, a region involved in movement, reduced pain more than
        sham treatment. Stimulating a region in the front of the brain
        called the prefrontal cortex did not.
      </P>
      <P>
        Sleep, mood and quality of life improved similarly across groups.
        Headache was the most common side effect. If travel is difficult,
        ask how many visits the clinic expects and when you would reassess.
      </P>

      <H2 id="listen">Is closed-loop stimulation the same as AI?</H2>
      <P>
        A closed-loop device can measure the spinal cord’s electrical response
        and adjust the next pulse as you move. This feedback alone does not
        mean the device uses artificial intelligence.
      </P>
      <P>
        In the EVOKE trial, Nagy Mekhail of the Cleveland Clinic and colleagues
        compared two active systems for chronic back and leg pain. At three
        years, 78% with feedback and 49% with fixed output reported at least
        50% pain relief. The trial helps compare settings for people considering
        an implant. It cannot tell us how either system compares with no implant.
      </P>
      <P>
        A team at Albany Medical College studied whether machine learning could
        predict who might respond to spinal cord stimulation. The researchers
        called for testing in other patient groups. Ask whether an AI feature
        has improved patient outcomes in a trial or only predicted them.
      </P>

      <H2 id="arc">What risks and costs should I discuss before a trial?</H2>
      <P>
        Implant risks include infection, movement of the lead and nerve injury.
        In the diabetic neuropathy follow-up, five systems (3.2% of implants)
        needed removal because of infection. In the separate 50-person back
        pain study, four people needed another operation to revise the system.
        Each figure describes a particular study and procedure.
      </P>
      <P>
        A specialist will usually offer a temporary{" "}
        <Link className={link} href="/treatments/spinal-cord-stimulation">spinal cord stimulation trial</Link>{" "}
        before permanent implantation. Agree on a goal you can test, such as
        walking to the shops or sleeping through the night. A short trial
        cannot guarantee lasting relief.
      </P>
      <ul className="my-5 list-disc space-y-3 pl-5">
        <li>Which study included people with my diagnosis, and what else could I try?</li>
        <li>What will coverage include for the trial, implant, programming visits and any removal?</li>
        <li>Who can adjust the device near home, and whom should I contact if symptoms change?</li>
        <li>How will we track pain and <Link className={link} href="/understanding-pain/measuring-pain">daily function</Link> at three, six and twelve months?</li>
      </ul>
    </div>
  );
}
