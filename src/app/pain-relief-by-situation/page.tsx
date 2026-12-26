import ClinicalBanner from "@/components/ClinicalBanner";
import { pageMetadata } from "@/lib/metadata";
import ReadingGoals from "./ReadingGoals";
import SituationPicker from "./SituationPicker";

export const metadata = pageMetadata({
  path: "/pain-relief-by-situation",
  title: "Pain Relief by Situation",
  description: "Find pain guides for a flare, sleep, medicines or a specialist visit. Follow a reading path by goal and print questions for your clinician.",
});

export default function SituationPage() {
  return (
    <SituationPicker goals={<ReadingGoals />}>
      <div className="mx-auto mt-5 max-w-6xl px-5 sm:px-6">
        <ClinicalBanner art="walk" title="Pain relief by situation" label="Everyday support">
          Start with what’s getting in your way. Find a guide, explore options or prepare for a conversation.
        </ClinicalBanner>
      </div>
    </SituationPicker>
  );
}
