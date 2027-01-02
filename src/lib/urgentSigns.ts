/**
 * The urgent-care box at the top of each condition guide.
 *
 * `now` is for 911 or an emergency department. `soon` is for same-day or
 * prompt care. Every sign must come from the guide's own urgent-care section
 * (`section` links to it) or from a source listed in `sources`. content-lint
 * fails when a condition guide has no entry here.
 */
export type UrgentSigns = {
  now?: string;
  soon?: string;
  /** Heading id of the guide's own, sourced urgent-care section. */
  section?: string;
  sources?: { label: string; href: string }[];
};

const STROKE = { label: "MedlinePlus: stroke", href: "https://medlineplus.gov/stroke.html" };
const HEART = { label: "MedlinePlus: heart attack", href: "https://medlineplus.gov/heartattack.html" };
const TEMPORAL_ARTERITIS = {
  label: "NHS: temporal arteritis",
  href: "https://www.nhs.uk/conditions/temporal-arteritis/",
};

/** Shown on the conditions hub, where no single condition applies. */
export const GENERAL_URGENT_SIGNS: UrgentSigns = {
  now: "Call 911 or go to an emergency department for sudden severe pain, chest pain or trouble breathing, sudden weakness or numbness, new numbness around the groin, new loss of bladder or bowel control, fever with back or neck pain, or pain after major trauma.",
};

export const URGENT_SIGNS: Record<string, UrgentSigns> = {
  "low-back-pain": {
    now: "Go to an emergency department for new numbness around the groin or inner thighs, new trouble passing urine or controlling your bladder or bowels, worsening leg weakness, or back pain with fever or after major trauma.",
    section: "red-flags",
  },
  sciatica: {
    now: "Go to an emergency department for pain shooting down both legs at once, new numbness around the genitals, anus or inner thighs, new trouble with your bladder or bowels, or worsening leg weakness.",
    section: "red-flags",
  },
  "spinal-stenosis": {
    now: "Go to an emergency department for worsening leg weakness, new numbness in the groin or inner thighs, or new loss of bladder or bowel control or being unable to urinate.",
    soon: "Get prompt care for falls, new major balance problems, fever with back pain, or symptoms after significant trauma.",
    section: "urgent",
  },
  "neck-pain": {
    now: "Call 911 for neck pain after major trauma, or with sudden one-sided weakness or numbness, a drooping face, trouble speaking, severe new imbalance, loss of consciousness, or a sudden severe headache. Go to an emergency department for new loss of bladder or bowel control.",
    soon: "Get prompt care for new clumsy hands, trouble walking, or weakness in several limbs.",
    section: "red-flags",
  },
  "shoulder-pain": {
    now: "Call 911 for shoulder pain with chest pressure, breathlessness, sweating or nausea. It can be a heart attack. Get emergency care after a fall if you cannot move the arm, the shoulder has changed shape, or the hand is numb, cold or pale.",
    soon: "Get prompt care for a hot, red, swollen shoulder with fever.",
    section: "red-flags",
  },
  "knee-and-hip-osteoarthritis": {
    soon: "Get same-day care if a joint suddenly becomes hot, red and swollen, especially with fever, or if you cannot put weight on the leg after a fall.",
    section: "specialist",
  },
  "arthritis-pain": {
    soon: "Get urgent care for a painful joint that is hot and swollen, or for joint pain with fever, chills or feeling generally unwell. A joint infection can look like a flare, even if you have had arthritis for years.",
    sources: [{ label: "NHS: joint pain", href: "https://www.nhs.uk/symptoms/joint-pain/" }],
  },
  migraine: {
    now: "Get emergency care for a sudden, severe headache that peaks in seconds, new weakness or trouble speaking, headache with fever and a stiff neck, or a first episode of possible aura.",
    soon: "Get urgent assessment for a major change in your usual pattern or a first severe headache after age 50.",
    section: "diagnosis",
  },
  "tension-and-cluster-headache": {
    now: "Get medical help right away for a sudden, severe headache, a headache after a head injury, or a headache with a stiff neck, fever, confusion, weakness, numbness, double vision, convulsions, trouble breathing or loss of consciousness.",
    section: "urgent",
  },
  "trigeminal-neuralgia": {
    now: "Call 911 for sudden facial drooping, weakness, numbness, or trouble speaking or seeing. These can be signs of a stroke.",
    soon: "Get urgent care for new pain at the side of the head with a tender scalp, jaw pain when you chew, or vision changes. An inflamed artery can cause these and can lead to blindness if it is not treated quickly.",
    sources: [STROKE, TEMPORAL_ARTERITIS],
  },
  "tmj-disorders": {
    now: "Call 911 for jaw pain with chest discomfort, shortness of breath, sweating or nausea. It can be a heart attack.",
    soon: "Get urgent care if you cannot eat or drink, your jaw locks, or you have a tender scalp, frequent severe headaches, double vision or vision loss.",
    sources: [
      HEART,
      { label: "NHS: jaw disorders", href: "https://www.nhs.uk/conditions/temporomandibular-disorder-tmd/" },
    ],
  },
  "neuropathic-pain": {
    now: "Call 911 for sudden numbness or weakness, especially on one side of the body, or sudden trouble speaking, seeing or walking. These can be signs of a stroke.",
    soon: "Get urgent care if nerve symptoms appeared suddenly, or if a wound in a numb area is not healing, is draining pus, or has hot, swollen or red skin around it.",
    sources: [
      STROKE,
      { label: "NHS: peripheral neuropathy", href: "https://www.nhs.uk/conditions/peripheral-neuropathy/" },
    ],
  },
  "diabetic-neuropathy": {
    now: "Go to an emergency department for a foot wound or infection with fever, chills or feeling very sick, redness or swelling that is spreading quickly, skin that is turning black, or a foot that is suddenly cold, pale or blue.",
    soon: "Get care the same day for an open sore, or fluid or a bad smell from a wound. If a foot is hot, red and swollen, stay off it and get care the same day, even if it hardly hurts.",
    section: "feet",
  },
  "shingles-pain": {
    soon: "Get same-day care for blisters on the face or near the eye, which can cause lasting vision loss. Hearing loss, weakness on one side of the face, confusion or a severe headache also need prompt care. Antiviral medicine works best within 72 hours of the first symptoms.",
    section: "urgent",
  },
  "central-post-stroke-pain": {
    now: "Call 911 for new sudden numbness, weakness, facial drooping, confusion, trouble speaking, seeing or walking, or a sudden severe headache. Do not assume new symptoms come from your earlier stroke.",
    sources: [STROKE],
  },
  crps: {
    now: "Get emergency care for pain that keeps increasing under a cast, for a painful, swollen limb with chest pain or shortness of breath, or for hot, swollen skin with fever, confusion or faintness.",
    soon: "Get urgent care for new swelling, heat or color change in a limb that has not been checked. A blood clot or skin infection can look like CRPS.",
    sources: [
      { label: "MedlinePlus: compartment syndrome", href: "https://medlineplus.gov/ency/article/001224.htm" },
      { label: "NHS: deep vein thrombosis", href: "https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/" },
      { label: "NHS: cellulitis", href: "https://www.nhs.uk/conditions/cellulitis/" },
    ],
  },
  fibromyalgia: {
    now: "Call 911 for chest pain or pressure that does not go away, especially with sweating, nausea or shortness of breath, or for sudden weakness, facial drooping or trouble speaking. Do not assume new symptoms are fibromyalgia.",
    sources: [
      { label: "NHS: chest pain", href: "https://www.nhs.uk/conditions/chest-pain/" },
      STROKE,
    ],
  },
  "cancer-pain": {
    now: "Contact your cancer team right away, at any hour, for new or worsening back or neck pain, weakness, numbness, trouble walking, or trouble with your bladder or bowels. These can mean pressure on the spinal cord. If you cannot reach the team, go to an emergency department.",
    soon: "During cancer treatment, a fever of 100.5 °F (38 °C) or higher, or chills, also needs an urgent call.",
    sources: [
      {
        label: "Cancer Research UK: spinal cord compression",
        href: "https://www.cancerresearchuk.org/about-cancer/coping/physically/spinal-cord-compression/about",
      },
      {
        label: "National Cancer Institute: infection",
        href: "https://www.cancer.gov/about-cancer/treatment/side-effects/infection",
      },
    ],
  },
  "persistent-postsurgical-pain": {
    now: "After surgery, call 911 for trouble breathing, chest pain, fainting, sudden confusion or bleeding that will not stop. Go to an emergency department for a cold or pale arm or leg, new weakness or loss of feeling, new loss of bladder or bowel control, or pain that is quickly getting worse.",
    soon: "Get care the same day for new swelling in one leg, or a fever with spreading redness or fluid from the wound.",
    section: "urgent",
  },
  endometriosis: {
    now: "Go to an emergency department for sudden severe pelvic pain, fainting, very heavy bleeding, a hard or quickly swelling belly, or pelvic pain when you are or could be pregnant.",
    soon: "Get care the same day for pelvic pain with a fever, or if you keep vomiting.",
    section: "urgent",
  },
  "chronic-pelvic-pain": {
    now: "Get emergency care for pelvic pain that is severe or getting worse, or that comes with fainting, heavy vaginal bleeding, trouble breathing, sudden confusion or pain at the tip of your shoulder.",
    soon: "Get urgent care for pelvic pain with fever, vomiting, blood in your urine or stool, trouble passing urine or stool, or if you could be pregnant.",
    sources: [{ label: "NHS: pelvic pain", href: "https://www.nhs.uk/conditions/pelvic-pain/" }],
  },
};
