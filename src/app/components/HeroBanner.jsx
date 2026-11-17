export default function HeroBanner({ total = 9 }) {
  return (
    <section className="px-5 py-8 lg:px-14">
      <div className="rounded-2xl bg-gradient-to-r from-[#ff2e93] via-[#a855f7] to-[#7c3aed] p-1 shadow-[0_10px_30px_rgba(244,63,94,0.25)]">
        <div className="rounded-xl bg-white p-5 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-pink-100 pb-3">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-extrabold tracking-wider">
              <span className="bg-[#ff2e93] px-2 py-1 text-white">■ CYBER-BINDER.EXE</span>
              <span className="text-pink-700">✦ Y2K CASSETTE OS v2.4 ✦</span>
              <span className="bg-purple-100 px-2 py-1 text-purple-800">[READY]</span>
            </div>
            <div className="flex gap-1 text-xs"><span className="border bg-slate-100 px-2">_</span><span className="border bg-slate-100 px-2">□</span><span className="border bg-pink-600 px-2 text-white">✕</span></div>
          </div>
          <div className="mt-6 flex flex-col gap-5">
            <div className="flex flex-wrap gap-2 text-[10px] font-extrabold tracking-wide">
              <span className="border border-pink-500 bg-pink-100 px-3 py-2 text-pink-900 shadow-[2px_2px_0_#a43073]">▣ DIGI-MEM SLOT #1</span>
              <span className="border border-sky-500 bg-sky-100 px-3 py-2 text-sky-900 shadow-[2px_2px_0_#0060ac]">● CYBER-SYNC [OK]</span>
              <span className="border border-purple-400 bg-purple-100 px-3 py-2 text-purple-900 shadow-[2px_2px_0_#7b41b4]">★ {total} SHOWS IN DECK / 28 ARCHIVED</span>
            </div>
            <div>
              <h1 className="font-headline-lg text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">TV BINDER <span className="text-[#ff2e93]">v2.4</span></h1>
              <p className="mt-1 font-headline-sm text-lg font-bold text-purple-700">✦ Pink Cyber Cassette Deck ✦</p>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">Your personal archive for every comfort show, late-night binge, and unfinished season.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
