export default function Footer() {
  return (
    <footer className="w-full bg-slate-100 py-8">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 px-5 text-center md:flex-row md:px-14 md:text-left">
        <div className="flex items-center gap-2"><span className="text-xl text-pink-600">✧</span><span className="font-headline-sm text-lg font-bold text-pink-700">TV CLUB</span><span className="text-xs text-slate-500">• Digital Cassette Vault &amp; Watch Diary</span></div>
        <div className="flex items-center gap-3 text-xs text-slate-500"><span>Archiving 2000s TV Memory Systems</span><span className="rounded-full bg-pink-100 px-3 py-1 font-bold text-pink-800">CRT Ready</span></div>
      </div>
    </footer>
  );
}
