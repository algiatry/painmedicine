"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { activeArtwork } from "@/lib/heroPilot";
import HomeSearch from "./HomeSearch";
import styles from "./HomeHero.module.css";
import { homeGoals } from "@/lib/homePaths";

export default function HomeHero() {
  const [choice, setChoice] = useState<(typeof homeGoals)[number]>(homeGoals[0]);
  const art = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (art.current) art.current.dataset.artwork = activeArtwork() ?? "signal";
  }, []);

  return (
    <div className={styles.hero}>
      <div className={styles.inner}>
        <p className={styles.label}>Independent &nbsp; / &nbsp; Patient guides</p>
        <h1 id="home-title">Understand your pain.{" "}<br /><em>Explore your options.</em></h1>
        <p className={styles.intro}>
          Find clear answers about symptoms, compare treatments and explore
          the research behind them. Bring your questions to your next visit.
        </p>
        {/* A single decorative sprite gives both groups the same network cost. */}
        <div className={styles.art} ref={art} aria-hidden="true">
          <div data-intent={choice.name}>
            <Image src="/clinical/hero-pair.avif" width={800} height={1520} alt="" unoptimized
              fetchPriority="high" loading="eager" />
          </div>
        </div>
        <div className={styles.controls}>
          <p id="home-goal">What would help you today?</p>
          <div role="group" aria-labelledby="home-goal" className={styles.options}>
            {homeGoals.map((option) => (
              <button key={option.name} type="button" aria-pressed={choice === option}
                onClick={() => setChoice(option)}>{option.name}</button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            {homeGoals.map(goal => (
              <nav key={goal.name} aria-label={goal.name} className={styles.links} data-active={choice === goal}>
                <strong>{goal.name}</strong>
                {goal.links.map(([label, href]) => (
                  <Link key={href} href={href} prefetch={false}>
                    {label} <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </nav>
            ))}
          </div>
          <div className={styles.search}><HomeSearch /></div>
        </div>
      </div>
    </div>
  );
}
