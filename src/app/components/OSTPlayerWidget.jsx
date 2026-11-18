export default function OSTPlayerWidget() {
  return (
    <div className="rounded-lg bg-surface-container-lowest/80 backdrop-blur-xl p-space-md shadow-[0_12px_32px_rgba(123,65,180,0.1)] flex items-center justify-between">
      <div className="flex items-center gap-space-sm">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-tertiary flex items-center justify-center text-on-primary shadow-[0_4px_10px_rgba(164,48,115,0.3)]">
          <span className="material-symbols-outlined text-[20px] animate-spin">album</span>
        </div>
        <div>
          <span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">
            OST Player #99
          </span>
          <p className="font-body-sm text-body-sm font-bold text-on-surface truncate max-w-[140px]">
            Where You Lead (Carole King)
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1 text-on-surface-variant">
        <button
          type="button"
          className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-[18px]">skip_previous</span>
        </button>
        <button
          type="button"
          className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-[0_2px_6px_rgba(164,48,115,0.4)]"
        >
          <span className="material-symbols-outlined text-[18px]">pause</span>
        </button>
        <button
          type="button"
          className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-[18px]">skip_next</span>
        </button>
      </div>
    </div>
  );
}