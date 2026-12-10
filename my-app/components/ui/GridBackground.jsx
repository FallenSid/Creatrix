/** Decorative technical grid + ambient green glow. Purely visual, non-interactive. */
export default function GridBackground({ glow = "top", animated = true, className = "" }) {
  const glowPos =
    glow === "right"
      ? "right-[-10%] top-[10%]"
      : glow === "center"
        ? "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        : "left-1/2 top-[-20%] -translate-x-1/2";
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className={`absolute inset-0 bg-tech-grid ${animated ? "animate-grid-drift" : ""}`} />
      <div
        className={`animate-glow-pulse absolute h-[480px] w-[480px] rounded-full bg-brand/20 blur-[140px] sm:h-[640px] sm:w-[640px] ${glowPos}`}
      />
    </div>
  );
}
