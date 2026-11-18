import StatChip from './StatChip';
import { statChips } from '../data/tvClub';

export default function WelcomeBanner() {
  return (
    <section className="relative w-full rounded-lg bg-surface-container-lowest/80 backdrop-blur-xl p-space-lg shadow-[0_12px_36px_rgba(244,114,182,0.12)]">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-space-lg">
        <div className="space-y-space-xs">
          <div className="flex items-center gap-space-sm flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-space-sm py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm uppercase tracking-wider shadow-[inset_0_1px_2px_rgba(255,255,255,0.8)]">
              <span
                className="material-symbols-outlined text-[13px] text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                stars
              </span>
              CLUB_MEMBERSHIP #0429
            </span>
            <div className="inline-flex items-center gap-1 px-space-sm py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[14px] text-secondary">save</span>
              <span>AUTOSAVED TO MEMORY CARD 2</span>
              <span className="w-1.5 h-1.5 rounded-full bg-secondary-container animate-ping" />
            </div>
          </div>

          <div className="flex items-baseline gap-space-sm flex-wrap">
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Welcome back, TV enthusiast!{' '}
              <span className="text-primary font-headline-lg">˚₊·—̳͟͞͞♡</span>
            </h1>
          </div>

          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            Stars Hollow autumn queue active. 2 cassettes awaiting quick sync before 12:00 AM broadcast.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-space-xs">
          {statChips.map((chip) => (
            <StatChip key={chip.label} {...chip} />
          ))}
          <div className="flex items-center gap-space-xs px-space-md py-2 rounded-full bg-primary text-on-primary shadow-[0_8px_16px_rgba(164,48,115,0.35)] hover:scale-105 transition-transform cursor-pointer">
            <span
              className="material-symbols-outlined text-[16px] text-primary-fixed-dim"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_fire_department
            </span>
            <span className="font-label-md text-label-md font-bold">128 Streak Pts</span>
          </div>
        </div>
      </div>
    </section>
  );
}