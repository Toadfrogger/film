'use client';

import Link from 'next/link';
import { useQuickLog } from './QuickLogProvider';
import { diaryEntries } from '../data/tvClub';

function Rating({ value, color }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div className={`flex items-center gap-1 ${color}`}>
      {Array.from({ length: full }).map((_, i) => (
        <span
          key={`f${i}`}
          className="material-symbols-outlined text-[14px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          star
        </span>
      ))}
      {half && (
        <span
          className="material-symbols-outlined text-[14px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          star_half
        </span>
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <span key={`e${i}`} className="material-symbols-outlined text-[14px]">
          star
        </span>
      ))}
    </div>
  );
}

export default function WatchDiaryWidget() {
  const { openModal } = useQuickLog();

  return (
    <section className="rounded-lg bg-surface-container-lowest/80 backdrop-blur-xl p-space-lg shadow-[0_12px_32px_rgba(244,114,182,0.1)] space-y-space-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <div className="w-8 h-8 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">auto_stories</span>
          </div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">Watch Diary Stream</h3>
        </div>
        <Link href="/diary" className="font-label-sm text-label-sm text-primary font-bold hover:underline">
          Full Vault &gt;
        </Link>
      </div>

      <div className="space-y-space-sm">
        {diaryEntries.map((entry) => (
          <Link
            key={entry.show + entry.time}
            href="/diary"
            className="flex items-start gap-space-sm p-space-sm rounded bg-surface-container-low/70 hover:bg-surface-container-low transition-colors"
          >
            <div className="w-10 h-10 rounded overflow-hidden flex-shrink-0">
              <img src={entry.poster} alt={entry.show} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0 space-y-0.5">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md font-bold text-on-surface truncate">
                  {entry.show}
                </span>
                <span className={`font-label-sm text-label-sm font-bold ${entry.noteColor}`}>
                  {entry.time}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                {entry.episode}
              </p>
              <div className="flex items-center gap-1">
                <Rating value={entry.rating} color={entry.starColor} />
                <span className="font-label-sm text-label-sm text-on-surface-variant ml-1 font-bold">
                  {entry.note}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="pt-space-xs">
        <button
          type="button"
          onClick={openModal}
          className="w-full py-2.5 rounded-full bg-surface-container-low text-primary hover:bg-primary-fixed hover:text-on-primary-fixed font-label-md text-label-md font-bold transition-all flex items-center justify-center gap-1.5 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]"
        >
          <span className="material-symbols-outlined text-[16px]">draw</span>
          <span>Open Scratchpad Log</span>
        </button>
      </div>
    </section>
  );
}