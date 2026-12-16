export default function SearchForm({ q = "" }: { q?: string }) {
  return (
    <>
      <form
        role="search"
        action="/search"
        method="get"
        className="mt-8 flex gap-2"
      >
        <input
          type="search"
          name="q"
          key={q}
          defaultValue={q}
          aria-describedby="search-help"
          placeholder="Search conditions, treatments, terms…"
          aria-label="Search PainMedicine.com"
          enterKeyHint="search"
          className="min-w-0 flex-1 rounded-xl border border-edge bg-paper px-4 py-3 text-base text-ink placeholder:text-subtle focus:border-brand"
        />
        <button
          type="submit"
          className="shrink-0 rounded-xl bg-brand px-5 py-3 font-semibold text-background transition-colors hover:bg-brand/90"
        >
          Search
        </button>
      </form>

      <p id="search-help" className="mt-3 text-sm text-muted">
        Search for a symptom or topic. Leave out personal details because your words appear in the page address.
      </p>
    </>
  );
}
