import { MedicalFigure } from "./MedicalFigure";

const touch = "A light touch that normally would not hurt causes pain.";
const heightened = "Something already painful hurts more than expected.";

export default function PainResponseFigure() {
  return (
    <MedicalFigure
      title="Allodynia and hyperalgesia"
      description="A feather touching the skin represents light touch. A starburst represents a painful stimulus. The labels describe how each feels."
      caption="The difference is whether the same stimulus would normally hurt."
      sources={[{
        label: "International Association for the Study of Pain terminology",
        href: "https://www.iasp-pain.org/resources/terminology/",
      }]}
      transcript={
        <ul className="space-y-2">
          <li><strong>Allodynia</strong> — {touch}</li>
          <li><strong>Hyperalgesia</strong> — {heightened}</li>
        </ul>
      }
      media={{
        kind: "svg",
        viewBox: "0 0 300 226",
        children: (
          <>
            <path d="M4 113H296" stroke="var(--line)" />
            {[0, 112].map((offset) => (
              <g key={offset} transform={`translate(0 ${offset})`} className="medical-mark">
                <path d="M6 80Q24 77 42 81T82 80M6 88Q24 85 42 89T82 88" />
                <path d="M12 96h4m11 1h4m11 1h4m11 0h4m11-1h4" />
              </g>
            ))}
            <g className="medical-mark">
              <path d="M25 78Q40 45 70 21M33 63Q26 45 42 30L43 38L48 25Q60 15 78 14Q77 31 65 44L55 45L61 48Q50 60 33 63Z" />
              <path d="M40 53L39 44M48 44L61 39M33 76l6-3m-23 1-4-4" />
            </g>
            <g className="medical-mark" strokeLinejoin="round">
              <path d="M44 132L50 151L68 142L59 161L79 166L57 171L63 187L44 175L25 187L31 171L9 166L29 161L20 142L38 151Z" />
              <path d="M15 153l-7-5m65 5 7-5m-47-12-4-8m26 8 4-8" />
            </g>
            <text x="100" y="34" className="medical-label">Allodynia</text>
            <text x="100" y="61" className="medical-detail">Light touch</text>
            <text x="100" y="84" className="medical-detail">feels painful.</text>
            <text x="100" y="146" className="medical-label">Hyperalgesia</text>
            <text x="100" y="173" className="medical-detail">A painful stimulus hurts</text>
            <text x="100" y="196" className="medical-detail">more than expected.</text>
          </>
        ),
      }}
    />
  );
}
