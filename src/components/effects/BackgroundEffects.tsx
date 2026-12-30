/**
 * Restrained architectural background layers: fine engineering grid,
 * distant ambient light washes, and subtle vignette depth.
 */
export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Fine grid pattern */}
      <div className="absolute inset-0 bg-grid-fine bg-[size:56px_56px] opacity-[0.42] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_40%,transparent_100%)]" />

      {/* Top electric-blue atmospheric wash */}
      <div className="absolute -top-40 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.14),rgba(34,211,238,0.05)_45%,transparent_72%)] blur-3xl" />

      {/* Secondary cyan/violet corner accents */}
      <div className="absolute right-[-140px] top-[38%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.06),transparent_68%)] blur-3xl" />
      <div className="absolute bottom-[12%] left-[-160px] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.065),transparent_70%)] blur-3xl" />

      {/* Soft vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(5,5,5,0.75)_100%)]" />
    </div>
  );
}
