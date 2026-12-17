import { guidePreviews } from "./previews";
import { pageMetadata } from "@/lib/metadata";
import Today from "./Today";

export const metadata = pageMetadata({
  title: "Pain Relief Today | Flare, Sleep and Self-Care Guides",
  description: "Find guides for a pain flare, a difficult night or everyday self-care. Check when to seek urgent care and explore support at your own pace.",
  path: "/pain-relief-today",
});

export default function TodayPage() {
  return <Today previews={guidePreviews()} />;
}
