/** Animated 404 bot illustration with gentle float, blinking eyes, and pulsing antenna. */
export default function NotFoundBot() {
  return (
    <div className="relative mx-auto flex w-16 flex-col items-center sm:w-20" aria-hidden>
      <svg
        viewBox="0 0 120 96"
        className="animate-float h-14 w-16 drop-shadow-[0_10px_20px_rgba(16,185,129,0.2)] sm:h-16 sm:w-20"
        fill="none"
      >
        {/* Antenna stem + pulsing tip */}
        <line x1="60" y1="16" x2="60" y2="30" stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
        <circle cx="60" cy="12" r="7" fill="#34d399" opacity="0.25" className="animate-ping motion-reduce:animate-none" style={{ transformOrigin: "60px 12px" }} />
        <circle cx="60" cy="12" r="5" fill="#10b981" />

        {/* Head */}
        <rect x="20" y="28" width="80" height="58" rx="18" fill="#0f172a" stroke="#10b981" strokeOpacity="0.3" strokeWidth="1.5" />

        {/* Eyes */}
        <g className="animate-bot-blink">
          <circle cx="44" cy="53" r="6.5" fill="#34d399" />
          <circle cx="76" cy="53" r="6.5" fill="#34d399" />
        </g>

        {/* Mouth */}
        <rect x="49" y="69" width="22" height="3.5" rx="1.75" fill="#34d399" />
      </svg>

      {/* Soft ground shadow */}
      <div className="-mt-1 h-1.5 w-10 rounded-full bg-emerald-500/15 blur-sm sm:w-12" />
    </div>
  );
}
