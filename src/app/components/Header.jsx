import Link from 'next/link';
import { navLinks } from '../data/tvClub';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/80 backdrop-blur-xl shadow-[0_4px_20px_rgba(244,114,182,0.12)]">
      <div className="h-20 w-full px-margin-desktop flex items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-md flex-shrink-0">
          <div className="flex items-center gap-space-xs">
            <span className="material-symbols-outlined text-primary text-[28px] animate-pulse">
              auto_awesome
            </span>
            <Link href="/" className="font-headline-md text-headline-md text-primary tracking-tight">
              TV CLUB
            </Link>
          </div>
          <div className="hidden xl:flex items-center gap-space-xs px-space-sm py-0.5 rounded-full bg-surface-container-low shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]">
            <span className="font-label-sm text-label-sm text-tertiary uppercase">
              v2.4 2000s edition
            </span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-space-xs p-1 rounded-full bg-surface-container-low/70 backdrop-blur-md shadow-[inset_0_1px_3px_rgba(0,0,0,0.04)]">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              aria-current={link.active ? 'page' : undefined}
              className={
                link.active
                  ? 'px-space-md py-1.5 font-label-md transition-all bg-primary-container text-on-primary-container rounded-full shadow-[inset_0_2px_2px_rgba(255,255,255,0.6)]'
                  : 'px-space-md py-1.5 font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all'
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-space-sm flex-shrink-0">
          <div className="relative hidden sm:flex items-center">
            <div className="flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container-low text-on-surface-variant shadow-[inset_0_2px_4px_rgba(30,27,75,0.05)]">
              <span className="material-symbols-outlined text-primary text-[18px]">search</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">TMDB Search...</span>
              <kbd className="font-label-sm text-label-sm px-1.5 py-0.5 rounded bg-surface-container-highest text-on-surface-variant">
                Ctrl+K
              </kbd>
            </div>
          </div>

          <div className="hidden 2xl:flex items-center gap-space-sm px-space-md py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed shadow-[0_2px_8px_rgba(123,65,180,0.15)]">
            <span className="material-symbols-outlined text-[16px] text-tertiary animate-spin">
              play_circle
            </span>
            <span className="font-label-sm text-label-sm font-bold">Watching: Gilmore Girls</span>
            <span className="w-1 h-1 rounded-full bg-tertiary" />
            <span className="font-label-sm text-label-sm">11:42 PM ♡</span>
          </div>

          <div className="flex items-center gap-space-xs p-1 pr-space-md rounded-full bg-surface-container-low shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-[0_4px_10px_rgba(164,48,115,0.35)]">
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </div>
            <span className="hidden md:inline font-label-md text-label-md text-on-surface">
              Y2K_Darling
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}