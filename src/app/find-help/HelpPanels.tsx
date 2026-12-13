"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./help.module.css";

// Next.js can update the fragment with pushState, which does not set CSS :target.
// Keep the native anchors for direct visits, history and script-free navigation.
export default function HelpPanels({ children }: { children: ReactNode }) {
  const panels = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = panels.current!;
    function syncFragment() {
      const id = location.hash.slice(1);
      const panel = document.getElementById(id);
      const active = panel?.parentElement === container ? panel : null;
      // A single history traversal can fire both popstate and hashchange.
      if (container.dataset.active === id) return;
      container.dataset.active = active?.id ?? "certified";
      if (active) {
        active.focus({ preventScroll: true });
        active.scrollIntoView();
      }
    }
    syncFragment();
    window.addEventListener("hashchange", syncFragment);
    window.addEventListener("popstate", syncFragment);
    return () => {
      window.removeEventListener("hashchange", syncFragment);
      window.removeEventListener("popstate", syncFragment);
    };
  }, []);

  return <div className={styles.panels + " space-y-6"} ref={panels}>{children}</div>;
}
