"use client";

import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { termSourceUrl } from "@/lib/glossary";
import { browse, entries, relatedTerms, topics } from "@/lib/glossaryBrowse";

const letters = [...new Set(entries.map(item => item.term[0]))];
const button = "min-h-11 rounded-lg border border-edge bg-surface font-semibold text-brand-strong hover:border-brand aria-pressed:bg-evergreen aria-pressed:text-white forced-colors:aria-pressed:outline";
const wrap = "mx-auto max-w-6xl px-4 sm:px-8";

export default function GlossaryExplorer({ comparison }: { comparison: ReactNode }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const results = browse(query, filter);

  function select(value: string) {
    setQuery("");
    setFilter(value);
  }

  // Restore the full index before following links from filtered results or browser history.
  useEffect(() => {
    function follow(event?: Event) {
      const id = location.hash.slice(1);
      if (!entries.some(item => item.id === id || "letter-" + item.term[0] === id)) return;
      if (event) {
        flushSync(() => {
          setFilter("");
          setQuery("");
        });
      }
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        target.querySelector("summary")?.focus({ preventScroll: true });
      }
      target?.scrollIntoView();
    }
    function repeat(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest("a");
      if (link && link.hash && link.href === location.href && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
        follow(event);
      }
    }
    follow();
    document.addEventListener("click", repeat);
    window.addEventListener("hashchange", follow);
    return () => {
      document.removeEventListener("click", repeat);
      window.removeEventListener("hashchange", follow);
    };
  }, []);

  function search(value: string) {
    setFilter("");
    setQuery(value);
  }

  return (
    <>
      <header className="bg-evergreen text-white">
        <div className={wrap + " @container relative py-7 sm:py-10"}>
          <Image unoptimized src="/clinical/medicine.webp" alt="" width={760} height={504}
            className="rounded-md hidden sm:block absolute top-6 right-2 w-[36%] sm:right-8 sm:w-[30%] lg:w-[36%]" />
          <nav aria-label="Breadcrumb" className="text-sm"><Link href="/" className="underline">Home</Link> / Glossary</nav>
          <h1 className="my-4 sm:max-w-[62%] text-[clamp(1.5rem,10cqw,2.25rem)] wrap-anywhere font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Pain terms, <em className="text-sunlight not-italic forced-colors:text-[CanvasText]">explained.</em>
          </h1>
          <div className="sm:w-3/5">
            <p>Look up a word from your visit or describe what you feel.</p>
            <div className="glossary-controls">
              <input type="search" ref={input} value={query} onChange={e => search(e.target.value)}
                className="mt-5 w-full rounded-xl bg-white p-4 text-evergreen"
                aria-label="Search pain terms and definitions" placeholder="Search words or symptoms" />
              <div className="flex flex-wrap items-center gap-x-4 text-sm">
                Try {["nerve pain", "light touch", "pacing"].map(word => (
                  <button key={word} className="min-h-11 underline underline-offset-4"
                    onClick={() => { search(word); input.current?.focus(); }}>{word}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className={wrap + " pt-7"}>
        {!query.trim() && (
          <div className="glossary-controls">
            <h2 className="text-sm font-bold tracking-widest uppercase">Browse by topic</h2>
            <div className="mt-3 mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {topics.map(({ name }) => (
                <button key={name} aria-pressed={filter === name} className={button + " py-3 px-2 wrap-anywhere"}
                  onClick={() => select(filter === name ? "" : name)}>
                  {name}
                </button>
              ))}
            </div>
            <h2 className="text-sm font-bold tracking-widest uppercase">By first letter</h2>
            <div className="mt-3 mb-7 flex flex-wrap gap-2">
              {letters.map(letter => (
                <button key={letter} aria-pressed={filter === letter} className={button + " min-w-9 flex-1"}
                  onClick={() => select(filter === letter ? "" : letter)}>{letter}</button>
              ))}
            </div>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-bold text-ink">{query.trim() ? "Search results" : filter || "All terms"}</h2>
          <button className={button + " glossary-controls px-4"} onClick={() => { select(""); input.current?.focus(); }}>Show all</button>
        </div>
        <p role="status" className="my-4">{results.length ? `${results.length} definition${results.length === 1 ? "" : "s"}` : "No matches. Try a shorter phrase or show all terms."}</p>
        <div key={query + ":" + filter}>
          {results.map(({ term, id, definition, href }, i) => (
            <div key={id}>
              {results[i-1]?.term[0] !== term[0] && !query.trim() &&
                <div className="scroll-mt-28" id={"letter-" + term[0]} />}
              <details id={id} open={i === 0} className="group scroll-mt-28 border-b border-line px-4 open:rounded-xl open:bg-evergreen open:pb-5 open:text-white sm:px-6">
                <summary className="flex cursor-pointer justify-between gap-3 py-5 text-xl font-semibold wrap-anywhere">
                  {term}<span aria-hidden="true" className="group-open:hidden">+</span><span aria-hidden="true" className="hidden group-open:block">−</span>
                </summary>
                <p className="max-w-3xl">{definition}</p>
                {href && <Link prefetch={false} href={href} className="mt-2 inline-flex min-h-11 items-center font-semibold text-sunlight not-italic underline forced-colors:text-[LinkText]">Read the guide<span className="sr-only"> for {term}</span></Link>}
                {id === "allodynia" && <div className="rounded-xl bg-surface p-3 text-body">{comparison}</div>}
                {id === "hyperalgesia" && <a href="#allodynia" className="block py-3 underline">See the illustrated comparison with allodynia</a>}
                <div className="mt-3 flex flex-wrap gap-2 wrap-anywhere">
                  {relatedTerms(id).map(item => (
                    <a key={item.id} href={"#" + item.id} className="rounded-3xl border px-4 py-3 text-sm hover:underline">{item.term}</a>
                  ))}
                </div>
                <a href={termSourceUrl(id)} rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm underline underline-offset-4">Sources and version history<span className="sr-only"> for {term}, on GitHub</span></a>
              </details>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
