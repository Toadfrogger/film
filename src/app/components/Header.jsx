export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/80 backdrop-blur-xl shadow-[0_4px_20px_rgba(244,114,182,0.12)]">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-4 px-5 lg:px-14">
        <div className="flex shrink-0 items-center gap-4">
          <a href="#" className="flex items-center gap-2 font-headline-md text-2xl font-extrabold tracking-tight text-primary">
            <span className="animate-pulse text-[28px]">✧</span> TV CLUB
          </a>
          <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-purple-700 xl:inline">v2.4 · 2000s edition</span>
        </div>
        <nav className="hidden items-center gap-1 rounded-full bg-slate-100/80 p-1 lg:flex">
          {['Dashboard', 'My Library', 'Currently Watching', 'Statistics', 'Watch Diary'].map((item, i) => (
            <a key={item} href="#" className={`rounded-full px-4 py-2 text-xs font-bold transition ${i === 1 ? 'bg-pink-300 text-pink-950 shadow-inner' : 'text-slate-600 hover:text-pink-700'}`}>{item}</a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden rounded-full bg-purple-100 px-4 py-2 text-xs font-bold text-purple-800 2xl:block">▶ Watching: Gilmore Girls · 11:42 PM ♡</div>
          <div className="flex items-center gap-2 rounded-full bg-slate-100 p-1 pr-3">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-white">☺</div>
            <span className="hidden text-xs font-bold text-slate-700 md:inline">Y2K_Darling</span>
          </div>
        </div>
      </div>
    </header>
  );
}
