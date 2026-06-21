import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'co-brand' | 'vertical';
  size?: number;
}

export default function Logo({ className = '', variant = 'full', size = 48 }: LogoProps) {
  // A beautiful SVG rendering interlocking gold loops inspired by the Uptown Movement / Upper Borough brand
  const svgIcon = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-[#C5A880]"
    >
      {/* Outer Glow / Base Ring */}
      <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
      
      {/* 8 Interlocking Loops of the Sacred Geometry / Mandala Logo */}
      <g stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.95">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, index) => {
          return (
            <g transform={`rotate(${angle} 100 100)`} key={index}>
              {/* Loop Petal */}
              <path
                d="M100 25 C120 25, 135 45, 130 65 C125 85, 100 95, 100 110 C100 95, 75 85, 70 65 C65 45, 80 25, 100 25 Z"
                className="transition-all duration-300 hover:stroke-[4]"
              />
              {/* Inner accent ring node */}
              <circle cx="100" cy="65" r="8" stroke="currentColor" strokeWidth="2" opacity="0.8" />
              {/* Linking gold bead */}
              <path d="M100 25 a 1 1 0 1 0 0.001 0" fill="currentColor" strokeWidth="4" />
            </g>
          );
        })}
        {/* Subtle center golden ring */}
        <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="15" stroke="currentColor" strokeWidth="2" />
      </g>
    </svg>
  );

  if (variant === 'icon') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {svgIcon}
      </div>
    );
  }

  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        {svgIcon}
        <div className="mt-4 font-sans tracking-[0.15em] text-white font-extrabold uppercase leading-none text-xl">
          UBMA
        </div>
        <div className="mt-1.5 font-sans tracking-[0.25em] text-[#C5A880] font-bold uppercase text-[11px]">
          MARTIAL ARTS
        </div>
        <div className="w-12 h-[2px] bg-[#C5A880]/45 my-2.5" />
        <div className="font-mono tracking-widest text-[#C5A880]/70 text-[8px] uppercase font-bold">
          HOSTED BY UPTOWN MOVEMENT
        </div>
      </div>
    );
  }

  if (variant === 'co-brand') {
    return (
      <div className={`flex items-center gap-3.5 ${className}`}>
        <div className="shrink-0 relative">
          {svgIcon}
          {/* Subtle gold outer pulse */}
          <div className="absolute inset-0 border border-[#C5A880]/30 rounded-full animate-ping pointer-events-none scale-105" />
        </div>
        <div className="flex flex-col border-l border-[#C5A880]/35 pl-3.5">
          <div className="flex items-center gap-2">
            <span className="font-sans font-black uppercase tracking-[0.1em] text-white text-md leading-none">
              UBMA
            </span>
          </div>
          <div className="font-mono text-[9px] font-black uppercase mt-1.5 tracking-[0.15em] text-[#C5A880] flex items-center gap-1.5">
            <span>HOSTED BY UPTOWN MOVEMENT</span>
          </div>
        </div>
      </div>
    );
  }

  // default 'full' variant
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {svgIcon}
      <div>
        <div className="font-sans font-black tracking-wider text-xl uppercase text-white leading-none">
          UBMA
        </div>
        <div className="font-sans font-medium tracking-[0.25em] text-xs text-[#C5A880] uppercase mt-1 leading-none">
          MARTIAL ARTS
        </div>
      </div>
    </div>
  );
}
