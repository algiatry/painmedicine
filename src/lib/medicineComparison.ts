// Only published examples. Searches run in the browser and never create a URL.
export const medicines = [
  {
    group: "Acetaminophen", examples: "Acetaminophen (Tylenol, also called paracetamol)",
    use: "Pain or fever", caution: "Liver injury from excess amounts or duplicate ingredients",
    slug: "acetaminophen-and-nsaids",
  },
  {
    group: "NSAIDs", examples: "Ibuprofen, naproxen, aspirin",
    use: "Pain and inflammation", caution: "Stomach bleeding, kidney and heart risks",
    slug: "acetaminophen-and-nsaids",
  },
  {
    group: "Topical treatments", examples: "Lidocaine, capsaicin, diclofenac gel (an NSAID)",
    use: "Local pain", caution: "Skin irritation, application site and risks of the active ingredient",
    slug: "topicals-for-pain",
  },
  {
    group: "Gabapentinoids", examples: "Gabapentin (Neurontin), pregabalin (Lyrica)",
    use: "Some forms of nerve pain", caution: "Dizziness and sleepiness",
    slug: "antidepressants-and-anticonvulsants",
  },
  {
    group: "Antidepressants", examples: "Duloxetine (Cymbalta), amitriptyline",
    use: "Some forms of nerve pain", caution: "Side effects and interactions with other medicines",
    slug: "antidepressants-and-anticonvulsants",
  },
  {
    group: "Muscle relaxants", examples: "Cyclobenzaprine",
    use: "Short-term muscle spasms", caution: "Drowsiness and driving safety",
    slug: "muscle-relaxants-for-pain",
  },
  {
    group: "Opioids", examples: "Morphine, oxycodone",
    use: "Selected cases of severe pain", caution: "Dependence, slowed breathing and overdose",
    slug: "opioid-stewardship",
  },
  {
    group: "Selective sodium channel blocker", examples: "Suzetrigine",
    use: "Moderate to severe acute pain in adults", caution: "Interactions with other medicines",
    slug: "suzetrigine",
  },
];

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function filterMedicines(query: string) {
  if (!query.trim()) return medicines;
  const normalized = normalize(query).replace(/\bnsaids\b/g, "nsaid");
  if (!normalized) return [];
  const terms = normalized.split(" ").filter(term => !/^(for|medicines?|medications?|meds)$/.test(term));
  if (!terms.length) return [];
  return medicines.filter(({ group, examples, use }) => {
    const aliases = (group === "NSAIDs" || examples.includes("NSAID")) ? "anti inflammatory antiinflammatory" : "";
    const text = normalize([group, examples, use, aliases].join(" "));
    return terms.every(term => text.includes(term));
  });
}
