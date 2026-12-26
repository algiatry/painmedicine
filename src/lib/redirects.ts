/**
 * Retired hubs and the page that now owns each intent. next.config.ts serves
 * these as 301s. Link to the destination, never to a source: tests/redirects.test.ts
 * rejects internal links and sitemap entries that still use a retired path.
 *
 * Destinations carry no fragment on purpose. Browsers then keep the one the
 * reader arrived with, so /reading-paths#safety still opens that section.
 */
export const RETIRED_HUBS = [
  { source: "/pain-relief-today", destination: "/pain-relief-by-situation" },
  { source: "/reading-paths", destination: "/pain-relief-by-situation" },
] as const;
