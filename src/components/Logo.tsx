import React from 'react';

export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <div className="flex items-center space-x-3 group">
      <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
          {/* Background circle dark */}
          <circle cx="50" cy="50" r="48" fill="#111" />
          {/* Gold G base */}
          <path d="M75 50 H55 V60 H65 C62 70 52 75 40 70 L47 85 C62 90 85 80 75 50" fill="url(#goldGradient)" />
          {/* Gold upper arch */}
          <path d="M45 25 C60 20 75 30 80 40 L65 45 C62 35 55 30 40 35 L45 25" fill="url(#goldGradient)" />
          {/* Silver K stem */}
          <path d="M30 25 H40 V75 H30 V25" fill="url(#silverGradient)" />
          {/* Silver K arms */}
          <path d="M40 50 L65 25 H52 L40 40 V50" fill="url(#silverGradient)" />
          <path d="M40 50 L60 75 H73 L40 47 V50" fill="url(#silverGradient)" />
          <defs>
            <linearGradient id="goldGradient" x1="40" y1="20" x2="85" y2="90" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="0.5" stopColor="#D97706" />
              <stop offset="1" stopColor="#78350F" />
            </linearGradient>
            <linearGradient id="silverGradient" x1="25" y1="20" x2="65" y2="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F8FAFC" />
              <stop offset="0.5" stopColor="#94A3B8" />
              <stop offset="1" stopColor="#334155" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col justify-center translate-y-0.5">
        <span className="text-xl leading-none font-bold tracking-widest text-[#94A3B8] group-hover:text-[#CBD5E1] transition-colors uppercase">
          KORVION
        </span>
        <span className="text-[10px] leading-tight font-semibold tracking-[0.3em] text-[#D97706] uppercase pl-0.5">
          Group
        </span>
      </div>
    </div>
  );
}
