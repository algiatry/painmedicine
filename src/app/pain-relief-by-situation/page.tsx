import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import SituationPicker from "./SituationPicker";

export const metadata = pageMetadata({
  path: "/pain-relief-by-situation",
  title: "Pain Relief by Situation",
  description: "Find pain guides for sleep, medicines, treatment decisions and specialist visits. Choose questions to print for your next conversation with a clinician.",
});

export default function SituationPage() {
  return (
    <SituationPicker>
      <div className="bg-evergreen text-white forced-colors:text-[CanvasText]">
        <div className="mx-auto grid max-w-6xl items-center px-5 pt-7 sm:px-6 md:grid-cols-2 md:gap-5 md:pb-7">
          <div>
            <h1 className="text-[clamp(2.35rem,5.5vw,5rem)] leading-[1.04] font-semibold tracking-tight">
              Pain relief <em className="text-sunlight not-italic md:block forced-colors:text-[CanvasText]">by situation</em>
            </h1>
            <p className="mt-3 max-w-md text-lg leading-snug md:text-xl">
              Start with what’s getting in your way. Find a guide, explore options or prepare for a conversation.
            </p>
          </div>
          <Image unoptimized src="/clinical/walk.webp" width={760} height={504} alt="" loading="eager"
            className="mx-auto my-5 w-full max-w-sm rounded-lg md:my-0 md:max-w-none" />
        </div>
      </div>
    </SituationPicker>
  );
}
