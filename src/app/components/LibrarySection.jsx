'use client';

import { useMemo, useState } from 'react';
import LibraryToolbar from './LibraryToolbar';
import ShowCard from './ShowCard';

export default function LibrarySection({ shows }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [view, setView] = useState('grid');

  const visibleShows = useMemo(() => shows.filter(show => {
    const matchesFilter = filter === 'all' || show.status === filter;
    const haystack = `${show.name} ${show.description} ${(show.tags || []).join(' ')}`.toLowerCase();
    return matchesFilter && haystack.includes(query.toLowerCase().trim());
  }), [shows, filter, query]);

  return (
    <section className="px-5 pb-12 lg:px-14">
      <LibraryToolbar {...{ filter, setFilter, query, setQuery, view, setView }} />
      {visibleShows.length ? (
        <div className={view === 'grid' ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid grid-cols-1 gap-4'}>
          {visibleShows.map(show => <ShowCard key={show.id} show={show} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-pink-300 bg-white/70 p-12 text-center text-sm font-bold text-slate-500">No tapes found. Try another search or filter ♡</div>
      )}
    </section>
  );
}
