import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  className = '',
}) => {
  const textClass = {
    sm: 'text-[17px]',
    md: 'text-xl',
    lg: 'text-2xl',
  }[size];

  return (
    <span
      className={`inline-block font-bold tracking-[-0.03em] text-white select-none whitespace-nowrap shrink-0 ${textClass} ${className}`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      Clarity<span className="text-[#C8FF35]">.</span>
    </span>
  );
};
