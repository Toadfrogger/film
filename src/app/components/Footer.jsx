export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low py-space-xl">
      <div className="w-full px-margin-desktop flex flex-col md:flex-row items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-primary text-[20px]">stars</span>
          <span className="font-headline-sm text-headline-sm text-primary">TV CLUB</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant pl-space-xs">
            • Digital Cassette Vault & Watch Diary
          </span>
        </div>
        <div className="flex items-center gap-space-md">
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Archiving 2000s TV Memory Systems
          </span>
          <span className="font-label-sm text-label-sm px-space-sm py-1 rounded-full bg-primary-fixed text-on-primary-fixed">
            CRT Ready
          </span>
        </div>
      </div>
    </footer>
  );
}