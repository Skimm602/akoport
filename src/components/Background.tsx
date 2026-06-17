/** Fixed, decorative page background: deep gradient, grid, and accent glows. */
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base vertical wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#13131a_0%,#09090b_55%)]" />

      {/* faint grid, masked so it fades at the edges */}
      <div className="absolute inset-0 bg-grid mask-fade-y opacity-60" />

      {/* electric-blue glow, top-left */}
      <div className="animate-float absolute -left-32 -top-32 h-[42rem] w-[42rem] rounded-full bg-accent/20 blur-[140px]" />

      {/* cooler glow, bottom-right */}
      <div
        className="animate-float absolute -bottom-40 -right-32 h-[40rem] w-[40rem] rounded-full bg-[#1e3a8a]/25 blur-[150px]"
        style={{ animationDelay: "-4s" }}
      />

      {/* subtle top hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}