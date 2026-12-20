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
    use: "Short-term relief of painful muscle spasms", caution: "Drowsiness and driving safety",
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
  const normalized = normalize(query)
    .replace(/\bnsaids\b/g, "nsaid")
    .replace(/\banti ?inflammator(?:y|ies)\b/g, "nsaid")
    .replace(/\bpain (?:killers?|relievers?)\b/g, "painkillers");
  if (!normalized) return [];
  const terms = normalized.split(" ").filter(term =>
    !/^(for|medicines?|medications?|meds|painkillers?|analgesics?)$/.test(term));
  if (!terms.length) return /\b(painkillers?|analgesics?)\b/.test(normalized) ? medicines : [];

  return medicines.filter(({ group, examples, use }) => {
    // Match one example at a time so diclofenac's NSAID label cannot
    // make a search for "lidocaine NSAID" match the topical group.
    return examples.split(", ").some(example => {
      const text = normalize([group, example, use].join(" "));
      return terms.every(term => text.includes(term));
    });
  });
}
