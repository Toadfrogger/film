export default function StatChip({ label, count, dotColor, countClass }) {
  return (
    <div className="group flex items-center gap-space-xs px-space-md py-2 rounded-full bg-surface-container-low shadow-[inset_0_2px_3px_rgba(255,255,255,0.9)] hover:scale-105 transition-transform cursor-pointer">
      <span className={`w-2.5 h-2.5 rounded-full ${dotColor}`} />
      <span className="font-label-md text-label-md text-on-surface-variant">{label}</span>
      <span className={`font-headline-sm text-headline-sm px-1.5 rounded-full ${countClass}`}>
        {count}
      </span>
    </div>
  );
}