import { notFound } from "next/navigation";
import SearchView from "../../SearchView";
import { searchMetadata } from "../../metadata";

type Props = PageProps<"/search/results/[term]">;

export const revalidate = 3600;

// Generate on the first request for each term.
export function generateStaticParams() {
  return [];
}

// Rewrites can pass a space as %20. No other escapes are accepted in
// the cached route. Free-form queries use searchParams on the sibling page.
function searchTerm(term: string) {
  const q = term.replaceAll("%20", " ").trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9 -]{0,63}$/.test(q)) notFound();
  return q;
}

export async function generateMetadata({ params }: Props) {
  return searchMetadata(searchTerm((await params).term));
}

export default async function SearchResults({ params }: Props) {
  return <SearchView q={searchTerm((await params).term)} />;
}
