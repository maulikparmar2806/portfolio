import React from "react";

interface PenguinGuitarProps {
  className?: string;
}

export default function PenguinGuitar({ className = "" }: PenguinGuitarProps) {
  return (
    <svg
      viewBox="0 0 144 124"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Musical notes */}
      <text x="114" y="28" fontSize="19" fill="currentColor" className="animate-note-float">
        ♪
      </text>
      <text x="126" y="56" fontSize="15" fill="currentColor" className="animate-note-float" style={{ animationDelay: "0.9s" }}>
        ♫
      </text>

      {/* Dangling legs (behind body) */}
      <path d="M50 92v12M78 92v12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />

      {/* Feet */}
      <ellipse cx="49" cy="108" rx="10" ry="5.5" transform="rotate(-14 49 108)" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5" />
      <ellipse cx="79" cy="108" rx="10" ry="5.5" transform="rotate(12 79 108)" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5" />

      {/* Head tuft */}
      <path
        d="M64 16c-2-6-7-8-11-6 4 2 5 4 6 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Body */}
      <path
        d="M64 16C84 16 94 36 94 60c0 20-10 36-30 36S34 80 34 60C34 36 44 16 64 16Z"
        fill="rgba(16,185,129,0.12)"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Belly */}
      <ellipse cx="64" cy="74" rx="19" ry="21" fill="#ffffff" opacity="0.92" />

      {/* Left flipper */}
      <path
        d="M35 60c-9 6-10 20-2 28 4-8 5-18 2-28Z"
        fill="rgba(16,185,129,0.12)"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Guitar */}
      <g transform="rotate(28 80 82)">
        <rect x="76" y="34" width="8" height="30" rx="2" fill="rgba(16,185,129,0.28)" stroke="currentColor" strokeWidth="2.5" />
        <rect x="73.5" y="24" width="13" height="12" rx="2.5" fill="rgba(16,185,129,0.28)" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M80 60c10 0 16 8 13.5 17 5.5 6 3.5 18-6.5 22-11 4-22-3-21-14 1-9 5-14 5-14-3-5 0-11 9-11Z"
          fill="rgba(16,185,129,0.28)"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="80" cy="80" r="5.5" fill="rgba(16,185,129,0.55)" stroke="currentColor" strokeWidth="1.5" />
        <rect x="73" y="91" width="14" height="3.5" rx="1.5" fill="currentColor" />
        <path d="M80 38v54" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      </g>

      {/* Right flipper strumming over the guitar */}
      <path
        d="M91 62c9 2 12 10 7 17-4-6-6-11-7-17Z"
        fill="rgba(16,185,129,0.12)"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Happy closed eyes */}
      <path d="M47 44q5-5 10 0M71 44q5-5 10 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

      {/* Beak */}
      <path d="M58 48h12l-6 8-6-8Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
