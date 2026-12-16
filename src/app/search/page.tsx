import SearchView from "./SearchView";
import { searchMetadata } from "./metadata";

export const revalidate = 3600;
export const metadata = searchMetadata("");

export default function SearchPage() {
  return <SearchView />;
}
