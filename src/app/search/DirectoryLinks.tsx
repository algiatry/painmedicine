"use client";

import { track } from "@vercel/analytics";
import { useEffect, useRef, type ReactNode } from "react";

// Search results and the directory share the same redacted analytics URL.
// Count each event once per mount, without a query, topic or destination.
export default function DirectoryLinks({ children }: { children: ReactNode }) {
  const viewed = useRef(false);
  const followed = useRef(false);

  useEffect(() => {
    function visible() {
      if (!document.hidden && !viewed.current) {
        viewed.current = true;
        track("directory_viewed");
      }
    }
    // Let the layout mount Vercel Analytics before the first event.
    const frame = requestAnimationFrame(visible);
    document.addEventListener("visibilitychange", visible);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visible);
    };
  }, []);

  return (
    <div className="min-w-0 space-y-10" onClickCapture={event => {
      if (followed.current || !(event.target instanceof Element)) return;
      if (event.target.closest("a[data-directory-guide]")) {
        followed.current = true;
        track("directory_guide_click");
      }
    }}>
      {children}
    </div>
  );
}
