import { H2, KeyTakeaways, P } from "@/components/science/Figure";

export default function PainMedicinesAndKidneyDisease() {
  return (
    <div>
      <KeyTakeaways items={[
        "Kidney function can change how long a medicine stays in the body.",
        "A cold remedy can contain the same kind of pain reliever as an arthritis medicine.",
        "A plan for days when you are sick can help you know whom to call.",
      ]} />

      <H2 id="kidney-test">What does my kidney test tell the pharmacist?</H2>
      <P>
        Imagine that you have used the same medicine for nerve pain for a year.
        At your next visit, the pharmacist asks for your latest kidney test.
        Why check again if the prescription has stayed the same?
      </P>
      <P>
        The kidneys clear some medicines from the blood. If filtering slows,
        more medicine can stay in the body between doses. That can raise the
        chance of side effects. The National Kidney Foundation lists gabapentin
        and pregabalin among the nerve pain medicines that need this kind of review.
      </P>
      <P>
        Your lab report may show an estimated glomerular filtration rate, or
        eGFR. It estimates how well the kidneys filter blood. A useful question
        for the prescriber is “Has my kidney function changed enough to affect
        how you prescribe this medicine?” A lab number alone cannot answer that.
      </P>

      <H2 id="blood-flow">Why ask about ibuprofen and naproxen?</H2>
      <P>
        These medicines belong to a group called NSAIDs. They can reduce blood
        flow through the kidneys. This is a different problem from a medicine
        building up because it leaves the body slowly.
      </P>
      <P>
        The National Institute of Diabetes and Digestive and Kidney Diseases
        explains that dehydration or low blood pressure can make kidney injury
        more likely with NSAIDs. Some cold products contain NSAIDs too. A
        pharmacist can check the active ingredients on both packages.
      </P>

      <H2 id="sick-days">What if I get sick between appointments?</H2>
      <P>
        Vomiting or diarrhea can make it hard to replace lost fluids. Before an
        illness, ask your kidney care team for a written plan. It can cover
        what to do if you cannot keep fluids down, which medicines need a
        call to the prescriber and whom to contact after hours.
      </P>
      <P>
        If you are sick now and cannot keep fluids down, contact your care
        team promptly. Discuss any medicine changes with your clinician.
      </P>

      <H2 id="review">What can I bring to a medication review?</H2>
      <P>
        A list can include everyday prescriptions, occasional pain relievers,
        cold products and supplements. Photos of the labels can help if you
        forget a name. If different clinicians prescribe your medicines, ask
        who will check the list when your next kidney test comes back.
      </P>
    </div>
  );
}
