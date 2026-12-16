import SearchView from "../SearchView";
import { searchMetadata } from "../metadata";

type Props = PageProps<"/search/results">;

function query(raw: string | string[] | undefined) {
  return (Array.isArray(raw) ? raw[0] : raw)?.trim() ?? "";
}

export async function generateMetadata({ searchParams }: Props) {
  return searchMetadata(query((await searchParams).q));
}

// Filters, pagination and arbitrary free text render per request.
export default async function SearchResults({ searchParams }: Props) {
  const { q, section, page } = await searchParams;
  return <SearchView q={query(q)} section={section} page={page} />;
}
