const filters = [
  ['all', 'All Shows'], ['watching', 'Watching'], ['completed', 'Completed'],
  ['on-hold', 'On Hold'], ['planned', 'Plan to Watch']
];

export default function LibraryToolbar({ filter, setFilter, query, setQuery, view, setView }) {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-pink-100 bg-white/80 p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap gap-2">
        {filters.map(([value, label]) => (
          <button key={value} onClick={() => setFilter(value)}
            className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${filter === value ? 'bg-pink-300 text-pink-950 shadow-inner' : 'bg-slate-100 text-slate-600 hover:bg-pink-100'}`}>
            {label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search your binder..."
          className="min-w-0 flex-1 rounded-full bg-slate-100 px-4 py-2 text-sm outline-none ring-pink-300 placeholder:text-slate-400 focus:ring-2 sm:w-56" />
        <button onClick={() => setView('grid')} aria-label="Grid view" className={`rounded-full px-3 py-2 text-sm ${view === 'grid' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-500'}`}>▦</button>
        <button onClick={() => setView('list')} aria-label="List view" className={`rounded-full px-3 py-2 text-sm ${view === 'list' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-500'}`}>☷</button>
      </div>
    </div>
  );
}
