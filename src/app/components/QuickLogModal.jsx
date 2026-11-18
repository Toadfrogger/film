'use client';

import { useState } from 'react';
import { useQuickLog } from './QuickLogProvider';

export default function QuickLogModal() {
  const { open, closeModal } = useQuickLog();
  const [hearts, setHearts] = useState(4);
  const [note, setNote] = useState('');
  const [spoilerShield, setSpoilerShield] = useState(true);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 backdrop-blur-md p-margin">
      <div className="relative w-full max-w-lg rounded-lg bg-surface-container-lowest p-space-lg shadow-[0_24px_60px_rgba(30,27,75,0.25)] space-y-space-md">
        <div className="flex items-center justify-between pb-space-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span className="w-3 h-3 rounded-full bg-tertiary-container" />
            <span className="w-3 h-3 rounded-full bg-secondary-container" />
            <span className="font-headline-sm text-headline-sm text-on-surface ml-2">
              Quick Log Drawer
            </span>
          </div>
          <button
            type="button"
            onClick={closeModal}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="p-space-sm rounded bg-surface-container-low flex items-center justify-between">
          <div>
            <span className="font-label-sm text-label-sm text-primary font-bold">
              LOGGING TAPE:
            </span>
            <h4 className="font-headline-sm text-headline-sm text-on-surface">
              Gilmore Girls: S04 E12
            </h4>
          </div>
          <span className="font-label-sm text-label-sm px-2 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-bold">
            Today, 11:58 PM
          </span>
        </div>

        <div className="space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase">
            Memory Rating (1-5 Hearts):
          </label>
          <div className="flex items-center gap-2 text-primary">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setHearts(n)}
                aria-label={`Rate ${n} hearts`}
                className="hover:scale-125 transition-transform"
              >
                <span
                  className="material-symbols-outlined text-[28px]"
                  style={{ fontVariationSettings: n <= hearts ? "'FILL' 1" : "'FILL' 0" }}
                >
                  favorite
                </span>
              </button>
            ))}
            <span className="font-label-md text-label-md text-on-surface-variant ml-2">
              {hearts.toFixed(1)} / 5.0
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase">
            Tape Notes & Reaction Diary:
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="Write your unfiltered thoughts... Luke's rant was hilarious, Lorelai's outfit was 10/10 Y2K perfection."
            className="w-full p-space-sm rounded bg-surface-container-low text-on-surface font-body-sm text-body-sm placeholder:text-on-surface-variant/60 shadow-[inset_0_2px_4px_rgba(30,27,75,0.05)] focus:outline-none focus:ring-2 focus:ring-primary-container resize-none"
          />
        </div>

        <div className="flex items-center justify-between p-space-sm rounded bg-surface-container-low">
          <div className="flex items-center gap-space-xs">
            <span className="material-symbols-outlined text-secondary text-[20px]">shield</span>
            <div>
              <p className="font-label-md text-label-md text-on-surface font-bold">Spoiler Shield</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant text-xs">
                Blur thoughts until club friends click to reveal
              </p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={spoilerShield}
              onChange={(e) => setSpoilerShield(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
          </label>
        </div>

        <div className="flex items-center justify-end gap-space-sm pt-space-xs">
          <button
            type="button"
            onClick={closeModal}
            className="px-space-md py-2 rounded-full bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={closeModal}
            className="px-space-lg py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md font-bold shadow-[0_6px_16px_rgba(164,48,115,0.35)] hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">save</span>
            <span>Commit To Diary</span>
          </button>
        </div>
      </div>
    </div>
  );
}