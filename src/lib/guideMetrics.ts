// Per mounted guide, never a visitor identifier. A jump to the end counts
// as depth only. Require attention separately for the reading-time event.
export function guideMetrics(send: (name: string) => void) {
  const sent = new Set<string>();
  let seconds = 0;
  function once(name: string) {
    if (sent.has(name)) return;
    sent.add(name);
    send(name);
  }
  function checkReading() {
    if (sent.has("article_engaged") && sent.has("article_50_percent")) {
      once("article_engaged_halfway");
    }
  }
  return {
    tick(active: boolean) {
      if (active && ++seconds === 45) {
        once("article_engaged");
        checkReading();
      }
      return seconds >= 45;
    },
    depth(percent: number) {
      if (percent >= 50 && !sent.has("article_50_percent")) {
        once("article_50_percent");
        checkReading();
      }
      if (percent >= 95) once("article_end_reached");
    },
    resource(path: string) {
      if (path === "/pain-diary" || path === "/headache-diary" || path === "/visit-checklist") {
        once("guide_printable_click");
      }
    },
    action(name: "reference_click" | "related_guide_click" | "guide_print_requested" | "comparison_used"
      | "comparison_filtered" | "guide_shortcut_used" | "study_example_used") {
      once(name);
    },
  };
}
