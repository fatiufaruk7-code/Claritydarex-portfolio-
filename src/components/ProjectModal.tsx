import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Calendar, Building2, CheckCircle2, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProjectPreviewMedia } from './ProjectPreviewMedia';
import type { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilarProject: (projectType: string) => void;
}

function isPublicUrl(url?: string): boolean {
  return Boolean(url && url.startsWith('http') && !url.includes('.darex.internal'));
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onStartSimilarProject,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const publicLive = isPublicUrl(project.liveUrl);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="relative w-full max-w-3xl bg-[#111313] border-t sm:border border-[#292E2C] rounded-t-xl sm:rounded-lg shadow-2xl shadow-black/80 overflow-hidden sm:my-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close Project Modal"
          className="absolute top-3.5 right-3.5 z-20 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md bg-[#080909]/90 hover:bg-[#171A1A] text-[#A1A8A5] hover:text-[#C8FF35] border border-[#292E2C] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.6} />
        </button>

        <div className="relative h-56 sm:h-80 w-full overflow-hidden bg-[#080909] border-b border-[#292E2C]">
          <ProjectPreviewMedia project={project} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111313] via-transparent to-transparent" />

          <div className="absolute bottom-3.5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-[#C8FF35] bg-[#080909]/90 px-2.5 py-1 rounded-xs border border-[#292E2C]">
              {project.category}
            </span>
            <div className="flex items-center gap-3 text-[#A1A8A5] bg-[#080909]/90 px-3 py-1 rounded-xs border border-[#292E2C]">
              <span className="flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#C8FF35]" strokeWidth={1.5} />
                {project.client}
              </span>
              <span className="flex items-center gap-1.5 tabular-nums">
                <Calendar className="w-3.5 h-3.5 text-[#C8FF35]" strokeWidth={1.5} />
                {project.year}
              </span>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          <div>
            <h3
              id="project-modal-title"
              className="text-xl sm:text-3xl font-bold text-white tracking-tight"
            >
              {project.title}
            </h3>
            <p className="mt-2.5 text-[#A1A8A5] text-sm sm:text-base leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {project.results && project.results.length > 0 && (
            <div className="bg-[#171A1A] border border-[#292E2C] rounded-md p-4 sm:p-5">
              <h4 className="text-xs font-medium text-[#A1A8A5] mb-3">
                Key Implementation Notes
              </h4>
              <ul className="space-y-2.5">
                {project.results.map((res, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-white">
                    <CheckCircle2
                      className="w-4 h-4 text-[#C8FF35] shrink-0 mt-0.5"
                      strokeWidth={1.8}
                    />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="text-xs font-medium text-[#A1A8A5] mb-2.5">
              Stack &amp; Tools
            </h4>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-white">
              {project.technologies.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span>{tech}</span>
                  {idx < project.technologies.length - 1 && (
                    <span className="text-[#292E2C]" aria-hidden="true">/</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#292E2C] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onStartSimilarProject(project.title);
                }}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md text-xs font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] transition-colors cursor-pointer"
              >
                <span>Inquire About Similar Build</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>

              {publicLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md text-xs font-medium text-white bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-colors"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A8A5]" />
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="min-h-[46px] px-4 py-2.5 rounded-md text-xs font-medium text-[#A1A8A5] hover:text-white bg-[#171A1A] border border-[#292E2C] hover:border-[#A1A8A5]/50 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
