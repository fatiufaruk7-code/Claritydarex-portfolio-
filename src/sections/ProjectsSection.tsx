import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, ArrowRight, Layers } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projects';
import type { ProjectItem } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const DEFAULT_CATEGORIES = ['All', 'Corporate', 'Web Apps', 'E-commerce', 'Portfolio', 'Portals'];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const projects = PROJECTS_DATA;
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories = useMemo(() => {
    const set = new Set<string>();
    set.add('All');
    projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    DEFAULT_CATEGORIES.forEach((c) => set.add(c));
    return Array.from(set);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());
  }, [projects, activeCategory]);

  return (
    <section id="projects" className="py-24 bg-[#111313] border-t border-[#292E2C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-wider text-[#C8FF35] font-semibold mb-3">
              Featured Work &amp; Prototypes
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              Engineered Solutions &amp; Interactive Demonstrations.
            </h2>
            <p className="mt-4 text-[#A1A8A5] text-base sm:text-lg leading-relaxed">
              Explore the modern web platforms, e-commerce storefronts, and digital portals we design and build with clean code, sub-second performance, and responsive interfaces.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#171A1A] border border-[#292E2C] rounded-xl self-start lg:self-auto">
            {categories.map((cat) => {
              const isSelected = activeCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#C8FF35] text-[#080909]'
                      : 'text-[#A1A8A5] hover:text-white hover:bg-[#202424]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project, index) => {
              const isImageBroken = failedImages[project.id];
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="group bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    {/* Project Image Preview */}
                    <div className="relative h-56 w-full overflow-hidden bg-[#202424] border-b border-[#292E2C]">
                      {!isImageBroken ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#202424]">
                          <Layers className="w-8 h-8 text-[#C8FF35] mb-2" strokeWidth={1.5} />
                          <span className="text-xs font-mono text-[#A1A8A5]">{project.category}</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171A1A]/90 via-transparent to-transparent" />
                    </div>

                    {/* Project Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#A1A8A5] mb-2.5">
                        <span className="text-[#C8FF35] font-semibold">{project.category}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{project.client || 'Client Showcase'}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-[#C8FF35] transition-colors line-clamp-1">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm text-[#A1A8A5] line-clamp-2 leading-relaxed">
                        {project.shortDescription}
                      </p>

                      {/* Unboxed Technologies Stack */}
                      <div className="mt-4 pt-3 border-t border-[#292E2C] flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-[#A1A8A5]">
                        {project.technologies.slice(0, 3).map((tech, tIdx) => (
                          <React.Fragment key={tIdx}>
                            <span>{tech}</span>
                            {tIdx < Math.min(project.technologies.length, 3) - 1 && (
                              <span className="text-[#292E2C]" aria-hidden="true">/</span>
                            )}
                          </React.Fragment>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="text-[#C8FF35]">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Footer Action Bar */}
                  <div className="px-6 py-4 flex items-center justify-between border-t border-[#292E2C] bg-[#111313]/50">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#C8FF35] hover:text-[#d6ff66] transition-colors cursor-pointer"
                    >
                      <span>View Architecture Specs</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#202424] text-[#A1A8A5] hover:text-[#C8FF35] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-colors"
                        title="Launch live demonstration"
                        aria-label={`Launch ${project.title} demonstration`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
