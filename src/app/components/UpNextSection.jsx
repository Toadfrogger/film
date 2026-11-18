import Link from 'next/link';
import { upNextShows } from '../data/tvClub';

function MiniShowCard({ show }) {
  return (
    <div className="group rounded bg-surface-container-lowest/80 backdrop-blur-md p-space-sm shadow-[0_8px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all cursor-pointer">
      <div className="relative w-full h-36 rounded overflow-hidden">
        <img
          src={show.poster}
          alt={show.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded-full bg-inverse-surface/80 text-inverse-on-surface font-label-sm text-label-sm font-bold">
          {show.when}
        </span>
      </div>
      <div className="pt-space-xs space-y-0.5">
        <h4 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors text-base truncate">
          {show.title}
        </h4>
        <p className="font-body-sm text-body-sm text-on-surface-variant">{show.episode}</p>
        <div className="flex items-center justify-between pt-1">
          <span className={`font-label-sm text-label-sm font-bold ${show.statusColor}`}>
            {show.status}
          </span>
          <span className="material-symbols-outlined text-[16px] text-on-surface-variant group-hover:text-primary">
            bookmark_add
          </span>
        </div>
      </div>
    </div>
  );
}

export default function UpNextSection() {
  return (
    <section className="space-y-space-md pt-space-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <span
            className="material-symbols-outlined text-primary text-[20px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            calendar_month
          </span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">
            Up Next On Your Schedule
          </h3>
          <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed ml-2 font-bold">
            WEEKEND QUEUE
          </span>
        </div>
        <Link
          href="/calendar"
          className="font-label-md text-label-md text-primary hover:underline font-bold flex items-center gap-1"
        >
          <span>View Full Calendar</span>
          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
        {upNextShows.map((show) => (
          <MiniShowCard key={show.title} show={show} />
        ))}
      </div>
    </section>
  );
}