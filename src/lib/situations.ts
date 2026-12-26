export type Situation = {
  id: "flare" | "sleep" | "medicines" | "progress" | "visit" | "surgery" | "care";
  title: string;
  label: string;
  intro: string;
  guides: { title: string; summary: string; href: string }[];
  questions: string[];
};

export const situations: Situation[] = [
  {
    id: "flare",
    title: "I’m having a flare",
    label: "A pain flare",
    intro: "If this feels different from your usual pain, start with the urgent care guide. For a familiar flare, explore pacing or put what’s changed into words.",
    guides: [
      {
        title: "When to get urgent care",
        summary: "Check the warning signs in the Pain Atlas.",
        href: "/conditions#urgent-care",
      },
      {
        title: "Pacing on a difficult day",
        summary: "Read about balancing activity and rest.",
        href: "/treatments/pacing-for-pain",
      },
      {
        title: "Describe changes in pain",
        summary: "Find words to describe what feels different.",
        href: "/understanding-pain/measuring-pain",
      },
    ],
    questions: [
      "What should my plan be when a flare starts?",
      "Which changes during a flare should I report to you?",
      "How should I adjust my activities during and after a flare?",
    ],
  },
  {
    id: "sleep",
    title: "Pain is keeping me awake",
    label: "Sleep and pain",
    intro: "A rough night can make the next day feel longer. Start with the sleep guide or choose a question to bring to your next visit.",
    guides: [
      {
        title: "How pain and sleep interact",
        summary: "Explore why disrupted sleep and pain can show up together.",
        href: "/understanding-pain/pain-and-sleep",
      },
      {
        title: "Pacing on a difficult day",
        summary: "Read about balancing activity and rest.",
        href: "/treatments/pacing-for-pain",
      },
      {
        title: "How to describe a hard night",
        summary: "Explore ways to explain how pain affects daily life.",
        href: "/understanding-pain/measuring-pain",
      },
    ],
    questions: [
      "What could be waking me up, and how can we tell?",
      "Could any of my medicines be affecting my sleep?",
      "What changes in my sleep would you like me to track?",
    ],
  },
  {
    id: "medicines",
    title: "I have questions about my medicines",
    label: "Medication safety",
    intro: "Start with a medicine you already use or a question about a new one. A pharmacist or prescriber can review your full list with you.",
    guides: [
      {
        title: "Understanding pain medicines",
        summary: "Get familiar with different types of pain relief.",
        href: "/treatments/medications-for-pain",
      },
      {
        title: "Checking over-the-counter labels",
        summary: "Compare acetaminophen and NSAIDs.",
        href: "/treatments/acetaminophen-and-nsaids",
      },
      {
        title: "Medicines and organ safety",
        summary: "Explore questions about your kidneys, liver, heart and stomach.",
        href: "/treatments/medication-organ-safety",
      },
      {
        title: "Living with kidney disease",
        summary: "Prepare for a medication review with your kidney team.",
        href: "/treatments/pain-medicines-and-kidney-disease",
      },
      {
        title: "Living with liver disease",
        summary: "Learn to spot overlapping ingredients on labels.",
        href: "/treatments/pain-medicines-and-liver-disease",
      },
    ],
    questions: [
      "What is each medicine meant to help with?",
      "Can we check for duplicate ingredients or interactions?",
      "Which side effects should prompt me to call, and whom should I contact?",
    ],
  },
  {
    id: "progress",
    title: "My treatment hasn’t helped",
    label: "Rethinking treatment",
    intro: "It can be discouraging to put time into treatment and still hurt. You can start by describing what you hoped would change.",
    guides: [
      {
        title: "How to measure progress",
        summary: "Consider changes in movement, sleep and daily tasks alongside pain scores.",
        href: "/understanding-pain/measuring-pain",
      },
      {
        title: "Comparing treatment options",
        summary: "Explore benefits, risks and the time different approaches may take.",
        href: "/treatments/comparing-your-options",
      },
      {
        title: "Finding another perspective",
        summary: "See who may be involved in your care.",
        href: "/what-is-pain-medicine/the-pain-team",
      },
    ],
    questions: [
      "How should we judge whether this treatment is helping?",
      "When should we review the plan if I’m still struggling?",
      "What other options could help with the activities I miss?",
    ],
  },
  {
    id: "visit",
    title: "I’m getting ready for a specialist visit",
    label: "Visit preparation",
    intro: "You don’t have to remember everything at once. Choose a few questions or open the printable checklist.",
    guides: [
      {
        title: "Your first visit",
        summary: "Get a sense of what a pain specialist may ask.",
        href: "/what-is-pain-medicine/your-first-visit",
      },
      {
        title: "Printable visit checklist",
        summary: "Find a place to organize medicines, records and goals.",
        href: "/visit-checklist",
      },
      {
        title: "Choosing a pain clinic",
        summary: "Review questions to ask before booking.",
        href: "/what-is-pain-medicine/pain-clinics-vs-pain-medicine",
      },
    ],
    questions: [
      "What do you think is contributing to my pain?",
      "What records or results would help you understand my history?",
      "Who will coordinate my care after this visit?",
    ],
  },
  {
    id: "surgery",
    title: "I want to explore alternatives to surgery",
    label: "Considering surgery",
    intro: "The options depend on your condition and why surgery came up. Use these guides to prepare a discussion with your care team.",
    guides: [
      {
        title: "Comparing options",
        summary: "Read about trade-offs across different types of care.",
        href: "/treatments/comparing-your-options",
      },
      {
        title: "Physical and behavioral therapies",
        summary: "Learn what rehabilitation and pain coping programs involve.",
        href: "/treatments/physical-and-behavioral-therapies",
      },
      {
        title: "Procedures and injections",
        summary: "Understand the questions to ask about a proposed procedure.",
        href: "/treatments/interventional-procedures",
      },
    ],
    questions: [
      "What problem would surgery address in my case?",
      "Which nonsurgical options could we discuss?",
      "What are the risks of waiting or getting a second opinion?",
    ],
  },
  {
    id: "care",
    title: "My pain is new or getting worse",
    label: "Finding care",
    intro: "If you’re concerned about a change in pain, contact a healthcare professional. This page cannot assess your symptoms or tell you whether it’s safe to wait.",
    guides: [
      {
        title: "When to get urgent care",
        summary: "Check the warning signs in the Pain Atlas.",
        href: "/conditions#urgent-care",
      },
      {
        title: "Finding a clinician",
        summary: "Explore directories and ways to connect with care.",
        href: "/find-help#certified",
      },
      {
        title: "Explaining what changed",
        summary: "Find words to describe what feels different.",
        href: "/understanding-pain/measuring-pain",
      },
    ],
    questions: [
      "How soon do I need to be seen?",
      "What changes would mean I need urgent help?",
      "Who should I call if this changes after hours?",
    ],
  },
];
