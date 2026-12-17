"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { activeArtwork } from "@/lib/heroPilot";
import HomeSearch from "./HomeSearch";
import styles from "./HomeHero.module.css";

const options = [
  { name: "Understand", title: "Explore low back pain", href: "/conditions/low-back-pain" },
  { name: "Compare", title: "Compare treatment guides", href: "/treatments#compare" },
  { name: "Prepare", title: "Plan your first visit", href: "/what-is-pain-medicine/your-first-visit" },
];

export default function HomeHero() {
  const [choice, setChoice] = useState(options[0]);
  const art = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (art.current) art.current.dataset.artwork = activeArtwork() ?? "signal";
  }, []);

  return (
    <div className={styles.hero}>
      <div className={styles.inner}>
        <p className={styles.label}>Independent &nbsp; / &nbsp; Patient guides</p>
        <h1 id="home-title">Living<br />with <em>pain.</em></h1>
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
            {options.map((option) => (
              <button key={option.name} type="button" aria-pressed={choice === option}
                onClick={() => setChoice(option)}>{option.name}</button>
            ))}
          </div>
          <div className={styles.links}>
            <span aria-live="polite" aria-atomic="true">
              <Link href={choice.href} prefetch={false}>{choice.title} <span aria-hidden="true">→</span></Link>
            </span>
            <HomeSearch />
          </div>
        </div>
      </div>
    </div>
  );
}
