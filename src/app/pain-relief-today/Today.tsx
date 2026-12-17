"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import ClinicalIcon from "@/components/ClinicalIcon";
import { choices, urgentHref } from "./choices";
import type { Preview } from "./previews";
import { GuideLinks, ReadingDialog, type View } from "./ReadingDialog";
import styles from "./today.module.css";

const dark = "(prefers-color-scheme: dark)";
function subscribe(update: () => void) {
  const media = window.matchMedia(dark);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export default function Today({ previews }: { previews: Record<string, Preview> }) {
  const systemNight = useSyncExternalStore(subscribe, () => window.matchMedia(dark).matches, () => false);
  const [override, setOverride] = useState<boolean>();
  const night = override ?? systemNight;
  const [simple, setSimple] = useState(false);
  const [large, setLarge] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [view, setView] = useState<View | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const buttons = useRef<HTMLDivElement>(null);

  function choose(index: number) {
    setSelected(index);
    requestAnimationFrame(() => {
      const panel = document.getElementById(choices[index].icon);
      panel?.querySelector("h2")?.focus({ preventScroll: true });
      if (panel) {
        const rect = panel.getBoundingClientRect();
        const clearance = parseFloat(getComputedStyle(panel).scrollMarginTop);
        if (rect.top < clearance || rect.bottom > window.innerHeight) {
          panel.scrollIntoView({ block: rect.height > window.innerHeight - clearance ? "start" : "nearest" });
        }
      }
    });
  }

  function reset() {
    const index = selected;
    setSelected(null);
    requestAnimationFrame(() => {
      if (index !== null) buttons.current?.querySelectorAll("button")[index]?.focus();
    });
  }

  const listButton = (
    <button onClick={() => setView({ kind: "list" })} aria-haspopup="dialog">
      <ClinicalIcon name="save" /> My list ({saved.length})
    </button>
  );

  return (
    <div className={styles.today} data-night={night} data-simple={simple}
      data-large={large} data-chosen={selected !== null}>
      <div className={styles.help}>
        <div className={styles.wrap}>
          <span>Medical emergency in the US? <a href="tel:911">Call 911</a></span>
          <Link href={urgentHref} prefetch={false} aria-haspopup="dialog"
            onNavigate={event => { event.preventDefault(); setView({ kind: "urgent" }); }}>
            When to get urgent care →
          </Link>
        </div>
      </div>

      <div className={styles.hero}>
        {!simple && <div className={styles.landscape} aria-hidden="true">
          <Image src="/clinical/daybreak.avif" width={1560} height={1040}
            unoptimized alt="" loading="eager" fetchPriority="high" />
        </div>}
        <div className={styles.wrap}>
          <div className={styles.tools} role="group" aria-label="Reading options">
            <button aria-pressed={night} onClick={() => setOverride(!night)}>
              <ClinicalIcon name="sleep" /> Night mode
            </button>
            <button aria-pressed={simple} onClick={() => setSimple(!simple)}>
              <ClinicalIcon name="list" /> Simple view
            </button>
            <button aria-pressed={large} onClick={() => setLarge(!large)}>Larger text</button>
          </div>
          <h1>Pain relief <em>today.</em></h1>
          <p>You don’t have to figure it all out at once.</p>
        </div>
      </div>

      <div className={styles.wrap}>
        <div className={styles.board}>
          <h2 id="goal" className={styles.goal}>What do you need right now?</h2>
          <div className={styles.menu} role="group" aria-labelledby="goal" ref={buttons}>
            {choices.map((choice, i) => (
              <button key={choice.title} onClick={() => choose(i)} aria-controls={choice.icon}
                aria-pressed={selected === i}>
                <ClinicalIcon name={choice.icon} className={styles.mark} />
                <span>
                  <strong className={styles.long}>{choice.title}</strong>
                  <strong className={styles.short}>{choice.shortTitle}</strong>
                  <span className={styles.subtitle}>{choice.subtitle}</span>
                </span>
              </button>
            ))}
          </div>

          {/* All four groups remain readable and linked without JavaScript. */}
          <div>
            {choices.map((choice, i) => (
              <section key={choice.title} className={styles.panel} id={choice.icon}
                aria-labelledby={choice.icon + "-heading"} data-active={selected === i}>
                <div>
                  <span className={styles.label}>{choice.subtitle}</span>
                  <h2 tabIndex={-1} id={choice.icon + "-heading"}>{choice.title}</h2>
                  <p>{choice.intro}</p>
                </div>
                <div>
                  <GuideLinks choice={choice} open={setView} simple={simple} />
                  <div className={styles.actions}>
                    <button onClick={reset}><span aria-hidden="true">←</span> All choices</button>
                    {!simple && (
                      <button aria-haspopup="dialog" onClick={() => setView({ kind: "focus", index: i })}>
                        <ClinicalIcon name="expand" /> Focus view
                      </button>
                    )}
                    {listButton}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <span>Choices stay on this page. Reload to clear.</span>
          {selected === null && saved.length > 0 && listButton}
          <Link href="/pain-relief-by-situation" prefetch={false}>More situations →</Link>
          <Link href="/pain-toolkit" prefetch={false}>Pain Toolkit →</Link>
        </div>
      </div>
      {view && <ReadingDialog view={view} open={setView} close={() => setView(null)}
        saved={saved} setSaved={setSaved} previews={previews} />}
    </div>
  );
}
