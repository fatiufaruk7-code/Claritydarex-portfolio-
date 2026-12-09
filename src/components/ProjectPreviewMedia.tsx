import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import type { ProjectItem } from '../types';

interface ProjectPreviewMediaProps {
  project: ProjectItem;
  className?: string;
  imageClassName?: string;
}

export const ProjectPreviewMedia: React.FC<ProjectPreviewMediaProps> = ({
  project,
  className = '',
  imageClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (project.id === 'personal-portfolio') {
    return (
      <div
        className={`relative w-full h-full bg-[#080909] flex flex-col justify-between p-4 sm:p-6 select-none overflow-hidden ${className}`}
      >
        {/* Minimal Browser Bar */}
        <div className="flex items-center justify-between border-b border-[#292E2C] pb-2.5 sm:pb-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#292E2C]" />
            <span className="w-2 h-2 rounded-full bg-[#292E2C]" />
            <span className="w-2 h-2 rounded-full bg-[#C8FF35]/80" />
          </div>
          <span className="text-[10px] font-mono text-[#A1A8A5]">
            claritydarex.vercel.app
          </span>
        </div>

        {/* Miniature Architectural UI Preview */}
        <div className="my-auto py-3 grid grid-cols-12 gap-3 sm:gap-4 items-end">
          <div className="col-span-7 space-y-2">
            <div className="text-[10px] font-medium text-[#C8FF35] truncate">
              Computer Science Student &amp; Web Developer
            </div>
            <div className="text-xs sm:text-base font-bold text-white leading-snug tracking-tight">
              Fatiu Faruk Olorundare
            </div>
            <div className="space-y-1.5 pt-0.5">
              <div className="h-1.5 w-full bg-[#292E2C]" />
              <div className="h-1.5 w-4/5 bg-[#292E2C]" />
            </div>
            <div className="pt-1.5 flex items-center gap-1.5 sm:gap-2">
              <span className="px-2 sm:px-2.5 py-1 rounded-xs bg-[#C8FF35] text-[#080909] text-[10px] font-semibold whitespace-nowrap">
                View Projects
              </span>
              <span className="px-2 sm:px-2.5 py-1 rounded-xs bg-[#171A1A] border border-[#292E2C] text-white text-[10px] whitespace-nowrap">
                Contact Me
              </span>
            </div>
          </div>

          <div className="col-span-5 bg-[#111313] border border-[#292E2C] rounded-xs p-2.5 sm:p-3 space-y-1.5 sm:space-y-2">
            <div className="flex items-center justify-between text-[9px] font-mono text-[#A1A8A5] border-b border-[#292E2C] pb-1">
              <span>Focus</span>
              <span className="text-[#C8FF35]">Clarity</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] text-white">
                <span className="font-mono text-[#C8FF35]">01</span>
                <span className="truncate">Frontend Engineering</span>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] text-white">
                <span className="font-mono text-[#C8FF35]">02</span>
                <span className="truncate">Responsive UI Design</span>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] text-white">
                <span className="font-mono text-[#C8FF35]">03</span>
                <span className="truncate">Vercel Deployment</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#292E2C] pt-2 text-[10px] font-mono text-[#A1A8A5]">
          <span>Clarity Portfolio</span>
          <span>@farukfatiu</span>
        </div>
      </div>
    );
  }

  if (!project.image || hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#171A1A] ${className}`}
      >
        <Layers className="w-8 h-8 text-[#C8FF35] mb-2" strokeWidth={1.5} />
        <span className="text-xs font-mono text-[#A1A8A5]">{project.title}</span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      className={`w-full h-full object-cover object-center ${imageClassName}`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
};
