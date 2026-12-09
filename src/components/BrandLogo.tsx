import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showWordmark?: boolean;
  showSublabel?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  className = '',
  showWordmark = true,
  showSublabel = true,
}) => {
  const dimensions = {
    sm: { box: 'w-8 h-8', text: 'text-base', sub: 'text-[9px]' },
    md: { box: 'w-9 h-9', text: 'text-lg', sub: 'text-[10px]' },
    lg: { box: 'w-11 h-11', text: 'text-xl', sub: 'text-xs' },
  }[size];

  return (
    <div className={`flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      {/* Minimal Geometric Emblem */}
      <div
        className={`relative ${dimensions.box} rounded-lg bg-[#171A1A] border border-[#292E2C] flex items-center justify-center transition-colors duration-200 group-hover:border-[#C8FF35]/60 shrink-0`}
      >
        <div className="flex items-center justify-center font-mono font-bold tracking-tighter text-sm leading-none">
          <span className="text-white">D</span>
          <span className="text-[#C8FF35] -ml-0.5">X</span>
        </div>
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className={`font-bold tracking-tight text-white font-sans ${dimensions.text}`}>
            DAREX
          </span>
          {showSublabel && (
            <span className={`font-mono uppercase tracking-[0.18em] text-[#A1A8A5] mt-1 font-medium ${dimensions.sub}`}>
              Digital Systems
            </span>
          )}
        </div>
      )}
    </div>
  );
};
