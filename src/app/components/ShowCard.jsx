'use client';

import Link from 'next/link';
import { useQuickLog } from './QuickLogProvider';

const variantClass = {
  primary:
    'bg-primary text-on-primary shadow-[0_8px_18px_rgba(164,48,115,0.35)] hover:scale-105 active:scale-95',
  tertiary:
    'bg-tertiary-fixed text-on-tertiary-fixed shadow-[0_4px_12px_rgba(123,65,180,0.18)] hover:scale-105',
  secondary:
    'bg-secondary text-on-secondary shadow-[0_6px_14px_rgba(0,96,172,0.3)] hover:scale-105',
  ghost:
    'bg-surface-container text-on-surface shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)] hover:bg-surface-container-high',
  'ghost-tertiary':
    'bg-surface-container text-on-surface hover:bg-surface-container-high',
  'ghost-secondary':
    'bg-surface-container text-on-surface hover:bg-surface-container-high',
};

export default function ShowCard({ show }) {
  const { openModal } = useQuickLog();
  const isTertiary = show.accent === 'tertiary';
  const isSecondary = show.accent === 'secondary';

  const titleHover = isTertiary
    ? 'group-hover:text-tertiary'
    : isSecondary
      ? 'group-hover:text-secondary'
      : 'group-hover:text-primary';

  return (
    <article className="relative group rounded-lg bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_16px_36px_rgba(244,114,182,0.14)] overflow-hidden transition-all duration-300 hover:shadow-[0_20px_42px_rgba(164,48,115,0.22)]">
      <div className="h-9 px-space-md bg-surface-container-low flex items-center justify-between shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-primary/70 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)]" />
          <span className="w-3 h-3 rounded-full bg-tertiary-container/80 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)]" />
          <span className="w-3 h-3 rounded-full bg-secondary-container/80 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)]" />
          <span className="font-label-sm text-label-sm text-on-surface-variant font-bold ml-2">
            {show.tapeLabel}
          </span>
        </div>
        <div className="flex items-center gap-space-xs">
          <span
            className={`font-label-sm text-label-sm px-2 py-0.5 rounded-full font-extrabold uppercase ${show.badgeClass}`}
          >
            {show.badge}
          </span>
          <span className={`material-symbols-outlined text-[18px] ${show.iconColor}`}>
            {show.icon}
          </span>
        </div>
      </div>

      <div className="p-space-lg flex flex-col md:flex-row gap-space-lg">
        <div className="relative w-full md:w-52 h-64 md:h-auto flex-shrink-0 rounded overflow-hidden shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
          <img
            src={show.poster}
            alt={show.posterAlt}
            className="w-full h-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-surface-container-lowest/30 to-surface-container-lowest/70 opacity-40" />
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2 py-1 rounded bg-inverse-surface/80 backdrop-blur-md text-inverse-on-surface font-label-sm text-label-sm">
            <span>{show.posterMeta.left}</span>
            {show.posterMeta.right && (
              <span className="text-primary-fixed font-bold">{show.posterMeta.right}</span>
            )}
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between space-y-space-md">
          <div>
            <div className="flex items-start justify-between gap-space-sm">
              <div>
                <h3
                  className={`font-headline-md text-headline-md text-on-surface tracking-tight transition-colors ${titleHover}`}
                >
                  <Link href={`/shows/${show.id}`} className="hover:underline">
                    {show.title}
                  </Link>
                </h3>
                <div className="flex items-center gap-space-xs mt-1 flex-wrap">
                  <span className="font-label-md text-label-md px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-extrabold">
                    {show.seasonTag}
                  </span>
                  <span className="font-body-md text-body-md text-on-surface font-semibold">
                    {show.episodeTitle}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    • {show.remaining}
                  </span>
                </div>
              </div>
              <span className="font-label-sm text-label-sm px-space-sm py-1 rounded-full bg-surface-container-high text-on-surface font-extrabold">
                {show.rating}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-sm line-clamp-2">
              {show.description}
            </p>
          </div>

          {show.progressStyle === 'segmented' ? (
            <div className="space-y-space-xs bg-surface-container-low/70 p-space-sm rounded">
              <div className="flex items-center justify-between font-label-sm text-label-sm">
                <span className="text-primary font-bold">{show.progressLabel}</span>
                <span className="text-on-surface font-extrabold">
                  {show.progressPercent}% CACHED
                </span>
              </div>
              <div className="grid grid-cols-22 gap-1 h-3.5 w-full bg-surface-container-high p-0.5 rounded-full">
                <div
                  className="h-full bg-gradient-to-r from-primary-container to-primary rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)]"
                  style={{ gridColumn: `span ${Math.round((show.progressPercent / 100) * 22)}` }}
                />
                <div
                  className="h-full bg-surface-container-highest/60 rounded-full"
                  style={{ gridColumn: `span ${22 - Math.round((show.progressPercent / 100) * 22)}` }}
                />
              </div>
              <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant pt-0.5">
                <span>Up Next: {show.upNext}</span>
                <Link href={`/shows/${show.id}`} className="text-primary font-bold hover:underline">
                  View All Season Tape &gt;
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-space-xs bg-surface-container-low/70 p-space-sm rounded">
              <div className="flex items-center justify-between font-label-sm text-label-sm">
                <span
                  className={`font-bold ${isTertiary ? 'text-tertiary' : isSecondary ? 'text-secondary' : 'text-primary'}`}
                >
                  {show.progressLabel}
                </span>
                <span className="text-on-surface font-extrabold">
                  {show.progressPercent}% READY
                </span>
              </div>
              <div className="h-2.5 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)] ${
                    isTertiary
                      ? 'bg-gradient-to-r from-tertiary-container to-tertiary'
                      : isSecondary
                        ? 'bg-gradient-to-r from-secondary-container to-secondary'
                        : 'bg-gradient-to-r from-primary-container to-primary'
                  }`}
                  style={{ width: `${show.progressPercent}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-space-sm pt-space-xs">
            <div className="flex items-center gap-space-xs">
              {show.actions.map((action) => {
                const isQuickLog = action.label === 'Log Thoughts' || action.label === 'Add New Show';
                return (
                  <button
                    key={action.label}
                    type="button"
                    onClick={isQuickLog ? openModal : undefined}
                    className={`flex items-center gap-1.5 px-space-md py-2 rounded-full font-label-md text-label-md font-bold transition-all ${variantClass[action.variant]}`}
                  >
                    <span className="material-symbols-outlined text-[16px]">{action.icon}</span>
                    <span>{action.label}</span>
                  </button>
                );
              })}
            </div>
            {show.footerNote && (
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                {show.footerNote}
              </span>
            )}
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">more_vert</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}