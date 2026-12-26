"use client";

import { trackEvent } from "@/lib/analytics";
import { useState } from "react";

export default function GuideFeedback() {
  const [answered, setAnswered] = useState(false);
  return (
    <div className="no-print mt-8 border-y border-line py-4">
      <p role="status" className="font-semibold">{answered ? "Thanks for your feedback." : "Did this guide answer your question?"}</p>
      {!answered && <div className="mt-3 flex gap-3">
        {["Yes", "No"].map(answer => (
          <button key={answer} type="button" className="min-h-11 rounded-full border border-brand px-6 font-semibold text-brand-strong hover:underline"
            onClick={() => {
              setAnswered(true);
              trackEvent(answer === "Yes" ? "guide_helpful" : "guide_unhelpful");
            }}>{answer}</button>
        ))}
      </div>}
    </div>
  );
}
