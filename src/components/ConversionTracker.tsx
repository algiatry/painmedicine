"use client";

import { useEffect } from "react";
import { trackConversion } from "@/lib/analytics";

/**
 * Counts one print, or one checklist use, per page load. Browsers do not say
 * whether a print finished or was saved as a PDF. Never reads what was checked.
 */
export default function ConversionTracker(props: { diary: "pain" | "headache" } | { checklist: true }) {
  const diary = "diary" in props ? props.diary : null;
  useEffect(() => {
    let sent = false;
    function used() {
      if (sent) return;
      sent = true;
      if (diary) trackConversion("diary_download", { diary });
      else trackConversion("checklist_used");
    }
    function changed(event: Event) {
      if (event.target instanceof HTMLInputElement && event.target.type === "checkbox") used();
    }
    const main = document.getElementById("main-content");
    window.addEventListener("beforeprint", used);
    if (!diary) main?.addEventListener("change", changed);
    return () => {
      window.removeEventListener("beforeprint", used);
      main?.removeEventListener("change", changed);
    };
  }, [diary]);
  return null;
}
