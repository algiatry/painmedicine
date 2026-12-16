"use client";

import ClinicalBanner from "@/components/ClinicalBanner";
import ClinicalIcon from "@/components/ClinicalIcon";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { choices } from "./choices";
import styles from "./today.module.css";

const dark = "(prefers-color-scheme: dark)";
function subscribe(update: () => void) {
  const media = window.matchMedia(dark);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export default function Today() {
  const systemNight = useSyncExternalStore(subscribe, () => window.matchMedia(dark).matches, () => false);
  const [override, setOverride] = useState<boolean>();
  const night = override ?? systemNight;
  const [simple, setSimple] = useState(false);

  return (
    <div className={styles.today} data-night={night} data-simple={simple}>
      <div className={styles.help}>
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-5 px-5 py-3 text-base">
          <span>Medical emergency in the US? <a href="tel:911">Call 911</a>.</span>
          <Link href="/conditions#urgent-care" prefetch={false}>When to get urgent care →</Link>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10">
        <div className="flex flex-wrap justify-end gap-2 py-3">
          <button aria-pressed={night} onClick={() => setOverride(!night)}>Night mode</button>
          <button aria-pressed={simple} onClick={() => setSimple(!simple)}>Simple view</button>
        </div>
        {simple ? <h1 className="text-4xl font-semibold">Pain relief today</h1> : (
          <ClinicalBanner art="pool" label="Everyday support" title="Pain relief today" night={night}>
            You don’t have to figure it all out at once. Choose what you need right now.
          </ClinicalBanner>
        )}
        <h2 className="my-5 text-3xl font-semibold">What do you need right now?</h2>
        <div className={styles.grid}>
          {choices.map(choice => (
            <details key={choice.title} name="today">
              <summary>
                {!simple && <ClinicalIcon name={choice.icon} className="size-11 shrink-0 rounded-md bg-[#edf6f6] p-2.5 text-[#005d59]" />}
                <span>
                  <strong className="block font-serif text-xl leading-tight sm:text-2xl">{choice.title}</strong>
                  <span className="mt-1 block text-base">{choice.subtitle}</span>
                </span>
                <span aria-hidden="true" className="ml-auto text-2xl">→</span>
              </summary>
              <div className="px-5 pb-5">
                <p className="mb-3">{choice.intro}</p>
                {choice.guides.map(guide => (
                  <Link className="block border-t py-3" key={guide.href} href={guide.href} prefetch={false}>
                    {guide.title}
                  </Link>
                ))}
                <button className="mt-3" onClick={event => {
                  const panel = event.currentTarget.closest("details");
                  if (panel) {
                    panel.open = false;
                    panel.querySelector("summary")?.focus();
                  }
                }}>← All choices</button>
              </div>
            </details>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap justify-between gap-4 text-base">
          <span>Choices stay on this page. No sign-in needed.</span>
          <Link href="/pain-relief-by-situation" prefetch={false}>More situations →</Link>
          <Link href="/pain-toolkit" prefetch={false}>Pain Toolkit →</Link>
        </div>
      </div>
    </div>
  );
}
