import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function Peptides() {
  return (
    <>
      <H2 id="knee">Did BPC-157 help 11 out of 12 people with knee pain?</H2>
      <P>
        Eleven people reported improvement. How much of that relief came from
        BPC-157 remains unknown. The researchers looked back at records from
        one clinic and reached 16 of 17 patients by phone about their
        knee pain. The survey used no standard measure of daily function. Twelve received BPC-157 alone. Four also received thymosin
        beta-4, and three of those four reported relief.
      </P>
      <P>
        Nobody in the study received a placebo or usual care alone for comparison.
        Knee pain can ease after a flare even without an injection. People also
        had different lengths of follow-up. So the 11 out of 12 figure tells us
        what people remembered feeling. It cannot tell you your odds of relief
        or whether damaged cartilage grew back.
      </P>
      <P>
        Duration matters too. A <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/40756949/">sports medicine review</a>{" "}
        reported that seven of the twelve described relief lasting more than
        six months. This was the same group of patients counted again.
      </P>
      <P>For a knee study with a comparison group, see how <Link className={link} href="/future-of-pain-medicine/regenerative-medicine#relief">platelet-rich plasma compared with saline</Link>.</P>
      <H2 id="research">How much human research is there?</H2>
      <P>
        Of 36 studies in that sports medicine review, 35 were preclinical.
        Researchers saw signs of tissue repair in animal injury models.
        A stronger tendon in an animal cannot tell us whether a person can
        climb stairs with less pain.
      </P>
      <P>
        A <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/42885452/">separate review of human studies</a>{" "}
        searched through June 1, 2026. It found three studies involving 30 people
        and rated the evidence very uncertain. Alongside the 16 knee patients,
        12 people took part in a bladder pain study and two in a safety study.
        These studies are too small to rule out uncommon harms.
      </P>
      <P>
        Researchers have also registered studies of BPC-157 for{" "}
        <a className={link} href="https://clinicaltrials.gov/study/NCT07437547">hamstring strains</a>{" "}
        and <a className={link} href="https://clinicaltrials.gov/study/NCT07803250">recovery after rotator cuff repair</a>.
        Neither registry entry had posted results when checked in December 2026.
      </P>
      <H2 id="tb500">Is TB-500 the same as thymosin beta-4?</H2>
      <P>
        The FDA uses the name TB-500 for a short piece of thymosin beta-4.
        The knee paper describes the second treatment as thymosin beta-4
        (TB4). We cannot assume the researchers used the specific fragment
        sold as TB-500. Even if they had, everyone in that group also received
        BPC-157. The study cannot isolate the effect of either ingredient.
      </P>
      <H2 id="hormones">What did CJC-1295 and ipamorelin studies measure?</H2>
      <P>
        These peptides can stimulate growth hormone release. In healthy adults,
        CJC-1295 raised blood levels of growth hormone and a related hormone
        called IGF-1. A trial of ipamorelin after abdominal surgery studied
        how quickly the digestive system recovered. Neither finding establishes
        relief from joint or tendon pain.
      </P>
      <P>
        Giving <Link className={link} href="/future-of-pain-medicine/growth-hormone">human growth hormone itself</Link>{" "}
        is a different treatment. Its fibromyalgia results cannot predict
        how these peptides would affect pain.
      </P>
      <H2 id="safety">What should I ask before considering a peptide injection?</H2>
      <P>
        Ask for a study of the exact product in people with your condition.
        What did the comparison group receive? How many people could walk,
        sleep or work more comfortably months later? How did the researchers
        check for side effects?
      </P>
      <P>
        Compounded drugs do not go through FDA approval. The FDA flags possible
        immune reactions and impurities with these peptides and reports serious
        reactions associated with CJC-1295, including a faster heart rate and
        blood vessels widening throughout the body. The frequency of these problems
        is unclear.
      </P>
      <P>
        Bring the product name and ingredient list to a clinician or pharmacist.
        If knee arthritis is the reason you are considering an injection, compare
        the evidence for <Link className={link} href="/conditions/knee-and-hip-osteoarthritis#injections">other knee treatments</Link>{" "}
        and agree on a daily activity you want to improve.
      </P>
    </>
  );
}
