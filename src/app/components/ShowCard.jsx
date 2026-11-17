const statusLabel = { watching: 'Watching', completed: 'Completed', 'on-hold': 'On Hold', planned: 'Plan to Watch' };

export default function ShowCard({ show }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border-2 border-pink-100 bg-white p-4 shadow-[0_12px_28px_-6px_rgba(244,114,182,0.18)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_36px_-6px_rgba(244,114,182,0.3)]">
      <div className="mb-3 flex items-center justify-between border-b border-pink-100 pb-3">
        <div className="flex gap-1.5"><i className="h-2.5 w-2.5 bg-pink-500"/><i className="h-2.5 w-2.5 bg-purple-500"/><i className="h-2.5 w-2.5 bg-sky-400"/></div>
        <span className="bg-purple-100 px-2 py-1 text-[10px] font-extrabold tracking-wide text-purple-800">CASSETTE #{String(show.id).padStart(2,'0')}</span>
      </div>
      <div className="relative h-56 overflow-hidden rounded-xl bg-slate-100">
        <img src={show.image} alt={`${show.name} aesthetic`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-white/10"/>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-extrabold text-pink-700">{statusLabel[show.status] || show.status}</span>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-bold text-white">
          {show.rating && <span>★ {show.rating}/10</span>}
          {show.episode && <span className="bg-purple-600 px-2 py-1">{show.episode}</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-headline-sm text-xl font-bold text-slate-900 group-hover:text-pink-600">{show.name}</h2>
          <span className="text-lg text-pink-500">♥</span>
        </div>
        <p className="mt-1 text-xs leading-5 text-slate-500">{show.description}</p>
        {show.tags?.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{show.tags.map(tag => <span key={tag} className="rounded-full bg-pink-50 px-2 py-1 text-[10px] font-bold text-pink-800">{tag}</span>)}</div>}
        {show.progress !== null && show.progress !== undefined && (
          <div className="mt-4">
            <div className="mb-1 flex justify-between text-[10px] font-extrabold uppercase tracking-wide text-slate-500"><span>Tape Progress</span><span className="text-pink-600">{show.progress}%</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-400 to-purple-500" style={{ width: `${show.progress}%` }}/></div>
          </div>
        )}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-dashed border-pink-200 pt-4">
          <span className="text-[10px] font-bold text-slate-400">DIGITAL CASSETTE</span>
          <button className="rounded-full bg-pink-100 px-3 py-2 text-[11px] font-extrabold text-pink-900 transition hover:bg-pink-500 hover:text-white">
            {show.status === 'completed' ? 'Review ↗' : show.status === 'planned' ? 'Start S01 ♡' : show.status === 'on-hold' ? 'Resume ▶' : '+ Next Ep ▸'}
          </button>
        </div>
      </div>
    </article>
  );
}
