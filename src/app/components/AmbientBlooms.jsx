export default function AmbientBlooms() {
  return (
    <>
      <div className="pointer-events-none absolute -top-32 -left-20 w-[480px] h-[480px] rounded-full bg-primary-fixed-dim/25 blur-[100px]" />
      <div className="pointer-events-none absolute top-1/3 -right-28 w-[520px] h-[520px] rounded-full bg-tertiary-fixed-dim/30 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 left-1/4 w-[420px] h-[420px] rounded-full bg-secondary-fixed/35 blur-[90px]" />
    </>
  );
}