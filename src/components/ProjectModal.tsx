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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 8 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="relative w-full max-w-3xl bg-[#111313] border border-[#292E2C] rounded-lg shadow-2xl shadow-black/80 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close Project Modal"
          className="absolute top-4 right-4 z-20 p-2 rounded-md bg-[#080909]/90 hover:bg-[#171A1A] text-[#A1A8A5] hover:text-[#C8FF35] border border-[#292E2C] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.6} />
        </button>

        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#080909] border-b border-[#292E2C]">
          <ProjectPreviewMedia project={project} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111313] via-transparent to-transparent" />

          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8FF35] bg-[#080909]/90 px-2.5 py-1 rounded-sm border border-[#292E2C]">
              {project.category}
            </span>
            <div className="flex items-center gap-4 text-xs text-[#A1A8A5] bg-[#080909]/90 px-3 py-1 rounded-sm border border-[#292E2C]">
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

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] tracking-tight"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-[#A1A8A5] text-sm sm:text-base leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {project.results && project.results.length > 0 && (
            <div className="bg-[#171A1A] border border-[#292E2C] rounded-md p-4 sm:p-5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] font-semibold mb-3">
                Key Implementation Notes
              </h4>
              <ul className="space-y-2.5">
                {project.results.map((res, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F5F5F5]">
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
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] font-semibold mb-3">
              Stack &amp; Tools
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-sm text-xs font-mono bg-[#171A1A] text-[#F5F5F5] border border-[#292E2C]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#292E2C] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onStartSimilarProject(project.title);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md text-xs font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] transition-colors cursor-pointer"
              >
                <span>Inquire About Similar Build</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>

              {publicLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md text-xs font-medium text-[#F5F5F5] bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-colors"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A8A5]" />
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2.5 rounded-md text-xs font-medium text-[#A1A8A5] hover:text-[#F5F5F5] bg-[#171A1A] border border-[#292E2C] hover:border-[#A1A8A5]/50 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
