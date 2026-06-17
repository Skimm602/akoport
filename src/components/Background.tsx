/** Fixed, decorative page background: bright wash, grid, and lively colour glows. */
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base light wash — kept bright in the centre for crisp text */}
      <div className="absolute inset-0 bg-[radial-gradient(110%_110%_at_50%_-10%,#ffffff_0%,#ffffff_42%,#f3f3fd_100%)]" />

      {/* faint grid, masked so it fades at the edges */}
      <div className="bg-grid mask-fade-y absolute inset-0 opacity-60" />

      {/* indigo glow, top-left */}
      <div className="animate-float absolute -left-40 -top-32 h-[34rem] w-[34rem] rounded-full bg-[#6366f1]/14 blur-[150px]" />

      {/* pink glow, top-right */}
      <div
        className="animate-float absolute -right-36 -top-16 h-[28rem] w-[28rem] rounded-full bg-[#ec4899]/10 blur-[150px]"
        style={{ animationDelay: "-3s" }}
      />

      {/* amber glow, bottom-left */}
      <div
        className="animate-float absolute -bottom-48 left-0 h-[30rem] w-[30rem] rounded-full bg-[#f59e0b]/10 blur-[150px]"
        style={{ animationDelay: "-6s" }}
      />

      {/* violet glow, bottom-right */}
      <div
        className="animate-float absolute -bottom-48 -right-32 h-[32rem] w-[32rem] rounded-full bg-[#8b5cf6]/12 blur-[150px]"
        style={{ animationDelay: "-4s" }}
      />

      {/* subtle top hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/50 to-transparent" />
    </div>
  );
}
