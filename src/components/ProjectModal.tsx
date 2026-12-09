import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { X, Calendar, Building2, CheckCircle2, ArrowRight, Layers } from 'lucide-react';
import type { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilarProject: (projectType: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onStartSimilarProject,
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="relative w-full max-w-3xl bg-[#171A1A] border border-[#292E2C] rounded-2xl shadow-2xl shadow-black/80 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Project Modal"
          className="absolute top-4 right-4 z-20 p-2 rounded-lg bg-[#111313]/90 hover:bg-[#202424] text-[#A1A8A5] hover:text-[#C8FF35] border border-[#292E2C] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.6} />
        </button>

        {/* Project Header Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#202424] border-b border-[#292E2C]">
          {!imageError ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#202424]">
              <Layers className="w-10 h-10 text-[#C8FF35] mb-2" strokeWidth={1.5} />
              <span className="text-xs font-mono text-[#A1A8A5]">{project.category}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#171A1A] via-[#171A1A]/40 to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C8FF35]">
              {project.category}
            </span>
            <div className="flex items-center gap-4 text-xs text-[#A1A8A5] bg-[#111313]/90 px-3.5 py-1.5 rounded-lg border border-[#292E2C]">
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

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="mt-3 text-[#A1A8A5] text-base leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Results / Highlights */}
          {project.results && project.results.length > 0 && (
            <div className="bg-[#111313] border border-[#292E2C] rounded-xl p-4 sm:p-5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] font-semibold mb-3">
                Technical Highlights &amp; Key Features
              </h4>
              <ul className="space-y-2.5">
                {project.results.map((res, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#C8FF35] shrink-0 mt-0.5" strokeWidth={1.8} />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies Used */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] font-semibold mb-3">
              Technologies &amp; Architecture Stack
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-[#202424] text-white border border-[#292E2C]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 border-t border-[#292E2C] flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={() => {
                onClose();
                onStartSimilarProject(project.title);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] transition-colors active:scale-[0.98] cursor-pointer"
            >
              <span>Inquire About Similar Project</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </button>

            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 rounded-lg text-sm font-medium text-[#A1A8A5] hover:text-white bg-[#111313] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-colors cursor-pointer"
            >
              Close Window
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
