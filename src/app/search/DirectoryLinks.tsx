"use client";

import { trackEvent } from "@/lib/analytics";
import { useEffect, useRef, type ReactNode } from "react";

// Search results and the directory share the same redacted analytics URL.
// Count each event once per mount, without a query, topic or destination.
export default function DirectoryLinks({ children }: { children: ReactNode }) {
  const viewed = useRef(false);
  const followed = useRef(false);

  useEffect(() => {
    // The analytics boundary can hydrate after this component. Its SDK sets
    // up the event queue before inserting its script into the document head.
    const observer = new MutationObserver(countView);
    function countView() {
      if (!window.va) return;
      observer.disconnect();
      if (!document.hidden && !viewed.current) {
        viewed.current = true;
        trackEvent("directory_viewed");
      }
    }
    if (!window.va) observer.observe(document.head, { childList: true });
    countView();
    document.addEventListener("visibilitychange", countView);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", countView);
    };
  }, []);

  return (
    <div className="min-w-0 space-y-10" onClickCapture={event => {
      if (followed.current || !(event.target instanceof Element)) return;
      if (event.target.closest("a[data-directory-guide]")) {
        followed.current = true;
        trackEvent("directory_guide_click");
      }
    }}>
      {children}
    </div>
  );
}
