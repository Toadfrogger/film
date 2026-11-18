'use client';

import { useState } from 'react';

const moodTags = [
  { label: '#Y2KClassic', hover: 'hover:bg-primary-fixed hover:text-on-primary-fixed' },
  { label: '#ComfortShow', hover: 'hover:bg-tertiary-fixed hover:text-on-tertiary-fixed' },
  { label: '#FallVibes', hover: 'hover:bg-secondary-fixed hover:text-on-secondary-fixed' },
  { label: '#WBMemories', hover: 'hover:bg-primary-fixed hover:text-on-primary-fixed' },
  { label: '#SpookyTeen', hover: 'hover:bg-tertiary-fixed hover:text-on-tertiary-fixed' },
];

export default function TMDBImporterWidget() {
  const [query, setQuery] = useState('');

  return (
    <section className="rounded-lg bg-surface-container-lowest/80 backdrop-blur-xl p-space-lg shadow-[0_12px_32px_rgba(0,96,172,0.1)] space-y-space-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <div className="w-8 h-8 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">travel_explore</span>
          </div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">TMDB Vault Importer</h3>
        </div>
        <span className="font-label-sm text-label-sm text-secondary font-bold">API ACTIVE</span>
      </div>

      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type show name (e.g. Dawson's Creek)..."
          className="w-full pl-10 pr-space-md py-2.5 rounded-full bg-surface-container-low text-on-surface font-body-sm text-body-sm placeholder:text-on-surface-variant/60 shadow-[inset_0_2px_4px_rgba(30,27,75,0.06)] focus:outline-none focus:ring-2 focus:ring-secondary-container"
        />
        <span className="material-symbols-outlined text-secondary text-[20px] absolute left-3 top-3">
          search
        </span>
      </div>

      <div className="space-y-space-xs">
        <span className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase tracking-wider">
          Fast Filter Tags:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {moodTags.map((tag) => (
            <button
              key={tag.label}
              type="button"
              className={`px-space-sm py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm font-bold transition-all ${tag.hover}`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
