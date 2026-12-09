import React from 'react';
import type { LucideIcon } from 'lucide-react';

export type ClassicIconVariant = 'platinum' | 'sapphire' | 'bronze' | 'emerald' | 'amber';
export type ClassicIconSize = 'sm' | 'md' | 'lg' | 'xl';

interface ClassicIconProps {
  icon: LucideIcon;
  variant?: ClassicIconVariant;
  size?: ClassicIconSize;
  className?: string;
  strokeWidth?: number;
}

export const ClassicIcon: React.FC<ClassicIconProps> = ({
  icon: Icon,
  variant = 'sapphire',
  size = 'md',
  className = '',
  strokeWidth = 1.5,
}) => {
  const sizeClasses = {
    sm: {
      container: 'w-9 h-9 rounded-lg',
      icon: 'w-4 h-4',
    },
    md: {
      container: 'w-11 h-11 rounded-xl',
      icon: 'w-5 h-5',
    },
    lg: {
      container: 'w-12 h-12 rounded-xl',
      icon: 'w-5 h-5',
    },
    xl: {
      container: 'w-14 h-14 rounded-2xl',
      icon: 'w-6 h-6',
    },
  }[size];

  const isAccent = variant === 'sapphire' || variant === 'emerald' || variant === 'amber';

  return (
    <div
      className={`relative ${sizeClasses.container} bg-[#202424] border border-[#292E2C] group-hover:border-[#C8FF35]/50 flex items-center justify-center transition-colors duration-200 shrink-0 ${className}`}
    >
      <Icon
        className={`${sizeClasses.icon} ${
          isAccent
            ? 'text-[#C8FF35]'
            : 'text-white group-hover:text-[#C8FF35]'
        } transition-colors duration-200`}
        strokeWidth={strokeWidth}
      />
    </div>
  );
};
