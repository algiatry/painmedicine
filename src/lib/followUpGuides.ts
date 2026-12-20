type Guide = { href: string; label: string; detail: string };

// Replace the two category shortcuts only where there is a specific next question.
export const followUpGuides = new Map<string, [Guide, Guide]>([
  ["/future-of-pain-medicine/pipeline", [
    { href: "/future-of-pain-medicine/reading-clinical-trials", label: "Read a trial result", detail: "Compare treatment and placebo groups" },
    { href: "/future-of-pain-medicine/vx-993", label: "Follow VX-993", detail: "See what researchers tested" },
  ]],
  ["/conditions/migraine", [
    { href: "/research-observatory/migraine", label: "Compare migraine trials", detail: "Pain relief and monthly migraine days" },
    { href: "/treatments/cgrp-and-headache-treatments", label: "Explore migraine medicines", detail: "Treating attacks and preventing them" },
  ]],
  ["/treatments/medication-organ-safety", [
    { href: "/treatments/pain-medicines-and-kidney-disease", label: "Kidney disease", detail: "How kidney function affects medicine choices" },
    { href: "/treatments/pain-medicines-and-liver-disease", label: "Liver disease", detail: "Questions about pain medicine safety" },
  ]],
  ["/treatments/interventional-procedures", [
    { href: "/treatments/epidural-steroid-injections", label: "Epidural injections", detail: "What to expect from a steroid injection" },
    { href: "/treatments/nerve-blocks-and-rfa", label: "Nerve blocks and ablation", detail: "How the two procedures differ" },
  ]],
  ["/understanding-pain/the-nocebo-effect", [
    { href: "/understanding-pain/the-placebo-effect", label: "The placebo effect", detail: "How expectations can influence relief" },
    { href: "/understanding-pain/pain-and-emotion", label: "Pain and emotion", detail: "How stress can change pain" },
  ]],
  ["/understanding-pain/the-placebo-effect", [
    { href: "/understanding-pain/the-nocebo-effect", label: "The nocebo effect", detail: "How expectations can shape side effects" },
    { href: "/future-of-pain-medicine/reading-clinical-trials", label: "Read a clinical trial", detail: "Compare results with a placebo group" },
  ]],
  ["/treatments/kratom", [
    { href: "/treatments/medication-organ-safety", label: "Medicine safety", detail: "Check for risks when combining medicines" },
    { href: "/treatments/complementary-pain-treatments", label: "Complementary treatments", detail: "Explore the evidence for other approaches" },
  ]],
]);
