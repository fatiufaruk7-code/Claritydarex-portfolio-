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
  showSublabel = false,
}) => {
  const textClass = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
  }[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <div className="w-7 h-7 rounded-md bg-[#171A1A] border border-[#292E2C] flex items-center justify-center font-mono text-[11px] font-semibold text-[#F5F5F5] tracking-tight shrink-0">
        FF
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className={`font-semibold tracking-tight text-[#F5F5F5] ${textClass}`}>
            Clarity<span className="text-[#C8FF35]">.</span>
          </span>
          {showSublabel && (
            <span className="text-[11px] text-[#A1A8A5] mt-1 font-normal">
              Fatiu Faruk Olorundare
            </span>
          )}
        </div>
      )}
    </div>
  );
};
