import { TREATMENT_COMPARISON } from "./site";

export const paths = [
  {
    id: "understand",
    goal: "Understand how pain works",
    steps: [
      { href: "/understanding-pain/how-pain-works", label: "How the body processes pain" },
      { href: "/understanding-pain/types-of-pain", label: "Learn the names for different types of pain" },
      { href: "/understanding-pain/measuring-pain", label: "Find words to describe your pain" },
    ],
  },
  {
    id: "daily-life",
    goal: "Explore pain in daily life",
    steps: [
      { href: "/understanding-pain/pain-and-sleep", label: "Explore the link between sleep and pain" },
      { href: "/understanding-pain/pain-and-emotion", label: "Read about pain and emotions" },
      { href: "/treatments/pacing-for-pain", label: "Learn what pacing means for daily activities" },
    ],
  },
  {
    id: "options",
    goal: "Weigh treatment options",
    steps: [
      { href: "/treatments", label: "Get an overview of pain treatments" },
      TREATMENT_COMPARISON,
      { href: "/find-help#questions", label: "Choose questions to ask a clinician" },
    ],
  },
  {
    id: "safety",
    goal: "Check medicine labels and risks",
    steps: [
      { href: "/treatments/medications-for-pain#types", label: "Look up an ingredient or medicine group" },
      { href: "/treatments/medication-organ-safety#labels", label: "Practice spotting overlapping ingredients" },
      { href: "/treatments/medication-organ-safety#practical", label: "Prepare a medicine list for a pharmacist" },
    ],
  },
  {
    id: "procedures",
    goal: "Prepare for a procedure",
    steps: [
      { href: "/treatments/interventional-procedures#procedure-guides", label: "Find the procedure your clinician mentioned" },
      { href: "/treatments/interventional-procedures#risks", label: "Ask about risks and recovery" },
      { href: "/understanding-pain/measuring-pain", label: "Plan how to track relief and daily activities" },
    ],
  },
  {
    id: "research",
    goal: "Understand a clinical trial",
    steps: [
      { href: "/future-of-pain-medicine/reading-clinical-trials", label: "Practice comparing two groups in a study" },
      { href: "/understanding-pain/the-placebo-effect#example", label: "See why the placebo group matters" },
      { href: "/search#research-observatory", label: "Compare trial records by condition" },
    ],
  },
  {
    id: "visit",
    goal: "Prepare for a first visit",
    steps: [
      { href: "/find-help", label: "Find a qualified pain specialist" },
      { href: "/what-is-pain-medicine/your-first-visit", label: "See what happens at a first appointment" },
      { href: "/visit-checklist", label: "Print a checklist to take with you" },
    ],
  },
] as const;
