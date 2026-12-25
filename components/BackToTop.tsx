"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function BackToTop() {
  const { progress, isVisible } = useScrollProgress();

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className={`back-to-top group fixed bottom-5 right-5 z-40 w-10 h-10 rounded-full bg-zinc-900/85 backdrop-blur-xl border border-white/10 shadow-xl shadow-black/30 flex items-center justify-center cursor-pointer transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-emerald-500/30 hover:border-emerald-500/40 ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-75 pointer-events-none"
        }`}
    >
      {/* Scroll progress ring */}
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r={RADIUS} fill="none" strokeWidth="2" className="stroke-white/10" />
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
          className="stroke-emerald-400 drop-shadow-[0_0_4px_rgba(16,185,129,0.6)] transition-[stroke-dashoffset] duration-150"
        />
      </svg>

      {/* Arrow: slides out the top and back in from below on hover */}
      <span className="relative w-4 h-4 overflow-hidden text-emerald-400">
        <svg className="absolute inset-0 w-4 h-4 transition-transform duration-300 group-hover:-translate-y-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.25" d="M12 19V5M5 12l7-7 7 7" />
        </svg>
        <svg className="absolute inset-0 w-4 h-4 translate-y-5 transition-transform duration-300 group-hover:translate-y-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.25" d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </span>
    </button>
  );
}
