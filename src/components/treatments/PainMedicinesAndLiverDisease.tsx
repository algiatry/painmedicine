import { H2, KeyTakeaways, P } from "@/components/science/Figure";

export default function PainMedicinesAndLiverDisease() {
  return (
    <div>
      <KeyTakeaways items={[
        "Two products sold for different symptoms can contain acetaminophen.",
        "APAP on a prescription label can mean acetaminophen.",
        "The type and severity of liver disease matter when a clinician reviews pain medicines.",
      ]} />

      <H2 id="two-labels">Why compare a cold remedy with a pain reliever?</H2>
      <P>
        One box says “pain relief” and another says “cold and flu.”
        The front of each box describes what the product is for. The active
        ingredients section tells you what is inside. If both lists include
        acetaminophen, both products contribute to the total amount.
      </P>
      <P>
        A prescription label can make that overlap hard to spot. The FDA
        lists APAP and Acetaminoph as abbreviations for acetaminophen.
        A pharmacist can identify each ingredient, including those in
        combination prescriptions. The FDA warns against using multiple
        acetaminophen products at the same time.
      </P>

      <H2 id="liver-history">What difference does cirrhosis make?</H2>
      <P>
        Your liver helps process many medicines. The American College of
        Gastroenterology explains that people with mild liver disease and
        people with more advanced disease such as cirrhosis can have
        different medication needs. A limit on a package may be too high
        for someone with cirrhosis.
      </P>
      <P>
        A question for your liver specialist is “Which ingredients should
        I check with you before I use a new medicine?” Ask how your diagnosis
        affects the plan for occasional pain as well as ongoing pain.
      </P>

      <H2 id="medicine-list">What else belongs on my list?</H2>
      <P>
        Include prescriptions from other clinics, over-the-counter products,
        vitamins and herbal supplements. Alcohol use matters too. It can affect
        how the liver processes acetaminophen. Sharing these details helps
        your clinician assess risk without having to guess.
      </P>
      <P>
        You can bring the packages to a pharmacist and ask “Can you mark any
        ingredients that appear twice?” If you have already taken a possible
        overdose, seek immediate help as described above.
      </P>
    </div>
  );
}
