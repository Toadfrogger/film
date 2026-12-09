
"use client";

import { Search, X } from "lucide-react";

export default function SearchBar({
  search,
  setSearch,
}) {
  return (
    <div className="flex flex-1 items-center gap-3
                    rounded-xl border border-outline
                    bg-white px-4 py-3
                    focus-within:border-primary">

      <Search size={19} className="text-muted" />

      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search your collection..."
        aria-label="Search movies"
        className="w-full bg-transparent text-sm
                   outline-none placeholder:text-muted"
      />

      {search && (
        <button
          onClick={() => setSearch("")}
          aria-label="Clear search"
        >
          <X size={17} className="text-muted" />
        </button>
      )}

    </div>
  );
}
