"use client";

import Logo from "./Logo";

const Loader = () => {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background px-6"
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
        {/* Outer glowing ring */}
        <div className="absolute h-24 w-24 rounded-full border-t-2 border-l-2 border-primary animate-spin motion-reduce:animate-none shadow-[0_0_16px_rgba(16,185,129,0.3)]" />

        {/* Inner pulsing circle with logo */}
        <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full border border-border bg-surface shadow-xl animate-pulse motion-reduce:animate-none">
          <Logo showWordmark={false} size={36} />
        </div>

        {/* Orbiting dots */}
        <div className="absolute flex h-32 w-32 items-center justify-center animate-[spin_2.6s_linear_infinite] motion-reduce:animate-none">
          <div className="absolute top-0 h-2 w-2 rounded-full bg-primary blur-[0.5px]" />
        </div>
        <div className="absolute flex h-32 w-32 items-center justify-center animate-[spin_1.8s_linear_infinite_reverse] motion-reduce:animate-none">
          <div className="absolute bottom-0 h-1.5 w-1.5 rounded-full bg-emerald-400/50 blur-[0.5px]" />
        </div>
      </div>

      {/* Launching label + sliding linear progress indicator */}
      <div className="mt-5 flex flex-col items-center gap-2.5">
        <span className="pl-[0.35em] font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-[#10B981]">
          Launching...
        </span>
        <div
          role="progressbar"
          aria-label="Loading"
          aria-valuetext="Loading"
          className="loader-progress-track h-1 w-[150px] overflow-hidden rounded-full"
        >
          <div className="loader-progress-fill" />
        </div>
      </div>
    </div>
  );
};

export default Loader;
