export default function WeeklyStreakWidget() {
  return (
    <section className="rounded-lg bg-surface-container-lowest/80 backdrop-blur-xl p-space-lg shadow-[0_12px_32px_rgba(244,114,182,0.12)] space-y-space-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shadow-[0_2px_8px_rgba(244,114,182,0.4)]">
            <span className="material-symbols-outlined text-[18px]">
              local_fire_department
            </span>
          </div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">Weekly Streak</h3>
        </div>
        <span className="font-label-sm text-label-sm px-space-sm py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-extrabold uppercase">
          LEVEL 04 POP-FAN
        </span>
      </div>

      <div className="p-space-md rounded bg-surface-container-low flex items-center justify-between shadow-[inset_0_2px_4px_rgba(30,27,75,0.04)]">
        <div className="space-y-0.5">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display-hero text-headline-lg text-primary font-black leading-none">
              7
            </span>
            <span className="font-label-md text-label-md text-on-surface-variant font-bold">
              DAYS CONSECUTIVE
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Daily episode logged before midnight
          </p>
        </div>
        <div className="relative w-16 h-16 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-surface-container-high"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
            />
            <path
              className="text-primary"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeDasharray="85, 100"
              strokeLinecap="round"
              strokeWidth="3.5"
            />
          </svg>
          <span className="absolute font-headline-sm text-headline-sm text-primary text-xs font-black">
            85%
          </span>
        </div>
      </div>

      <div className="space-y-space-xs">
        <div className="flex items-center justify-between font-label-sm text-label-sm">
          <span className="text-on-surface font-bold">Weekend Marathon Target: 8 / 10 Eps</span>
          <span className="text-tertiary font-bold">+50 PTS BADGE</span>
        </div>
        <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden p-0.5">
          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-tertiary-container to-tertiary" />
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant text-right">
          2 more episodes unlock &apos;Couch Empress 2004&apos;
        </p>
      </div>
    </section>
  );
}