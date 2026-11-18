'use client';

import { useQuickLog } from './QuickLogProvider';
import ShowCard from './ShowCard';
import { shows } from '../data/tvClub';

export default function ShowsSection() {
  const { openModal } = useQuickLog();

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-space-md">
        <div className="flex items-center gap-space-sm">
          <div className="p-2 rounded-full bg-primary-fixed text-on-primary-fixed shadow-[inset_0_1px_2px_rgba(255,255,255,0.8)]">
            <span
              className="material-symbols-outlined text-[22px] text-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              smart_display
            </span>
          </div>
          <div>
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-extrabold">
              Active Deck // Player 01
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Currently Watching
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-space-xs">
          <div className="p-1 rounded-full bg-surface-container-low flex items-center shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]">
            <button
              type="button"
              className="px-space-md py-1.5 rounded-full bg-primary-container text-on-primary-container font-label-md text-label-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.7)]"
            >
              Active (3)
            </button>
            <button
              type="button"
              className="px-space-md py-1.5 rounded-full text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
            >
              All In-Progress
            </button>
          </div>
          <button
            type="button"
            onClick={openModal}
            className="group flex items-center gap-space-xs px-space-md py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-[0_6px_16px_rgba(164,48,115,0.35)] hover:scale-105 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[16px] group-hover:rotate-90 transition-transform">
              add_circle
            </span>
            <span>Add New Show</span>
          </button>
        </div>
      </div>

      {shows.map((show) => (
        <ShowCard key={show.id} show={show} />
      ))}
    </>
  );
}