import React from "react";

export function CardoraLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer green C-arc */}
        <path
          d="M27.8 9.2A14.5 14.5 0 1 0 29.5 29.8"
          stroke="#05B169"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Top-right speed accent arc */}
        <path
          d="M22.5 5.4A14.8 14.8 0 0 1 32.8 13.5"
          stroke="#00AF66"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Inner green C-arc */}
        <path
          d="M25.6 15.1A7.6 7.6 0 1 0 25.6 24.9"
          stroke="#00AF66"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[23px] font-extrabold tracking-[-0.03em] text-[#0c2635] leading-none">
        Cardora
      </span>
    </span>
  );
}
