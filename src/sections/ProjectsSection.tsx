import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projects';
import { ProjectPreviewMedia } from '../components/ProjectPreviewMedia';
import type { ProjectItem } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES = ['All', 'Portfolio', 'Web Apps', 'Corporate', 'E-commerce', 'Portals'];

function isPublicUrl(url?: string): boolean {
  return Boolean(url && url.startsWith('http') && !url.includes('.darex.internal'));
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter(
      (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [activeCategory]);

  const showFeaturedRows = activeCategory === 'All' && filteredProjects.length >= 2;
  const featuredProjects = showFeaturedRows ? filteredProjects.slice(0, 2) : [];
  const secondaryProjects = showFeaturedRows ? filteredProjects.slice(2) : filteredProjects;

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 lg:py-28 bg-[#111313] border-b border-[#292E2C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header + Mobile-Friendly Filter Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-[#292E2C]"
        >
          <div className="max-w-xl space-y-3">
            <div className="text-xs font-mono text-[#C8FF35]">
              03. Selected Projects
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-[-0.025em]">
              Work &amp; Web Builds
            </h2>
            <p className="text-sm sm:text-base text-[#A1A8A5] leading-relaxed">
              A selection of websites, interfaces, and frontend concepts I have designed and developed with attention to layout, clarity, and responsive usability.
            </p>
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-md text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 border ${
                    isSelected
                      ? 'bg-[#C8FF35] text-[#080909] border-[#C8FF35] font-semibold'
                      : 'bg-[#171A1A] text-[#A1A8A5] border-[#292E2C] hover:text-white hover:border-[#A1A8A5]/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Featured Alternating Editorial Rows */}
        {featuredProjects.length > 0 && (
          <div className="divide-y divide-[#292E2C] border-b border-[#292E2C]">
            {featuredProjects.map((project, idx) => {
              const reverseOnDesktop = idx % 2 === 1;
              const publicLive = isPublicUrl(project.liveUrl);

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.35 }}
                  className="py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-center"
                >
                  {/* Visual Showcase */}
                  <div
                    className={`lg:col-span-7 ${
                      reverseOnDesktop ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-md bg-[#080909] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-colors cursor-pointer text-left"
                    >
                      <ProjectPreviewMedia
                        project={project}
                        imageClassName="group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </button>
                  </div>

                  {/* Metadata & Summary */}
                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      reverseOnDesktop ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-xs font-mono text-[#A1A8A5]">
                      <span className="text-[#C8FF35] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-[-0.02em]">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[#A1A8A5] leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>

                    {/* Unboxed Tech Stack */}
                    <div className="pt-4 border-t border-[#292E2C] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#A1A8A5]">
                      {project.technologies.map((tech, tIdx) => (
                        <React.Fragment key={tech}>
                          <span className="text-white/90">{tech}</span>
                          {tIdx < project.technologies.length - 1 && (
                            <span className="text-[#292E2C]" aria-hidden="true">
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Touch-Friendly Actions */}
                    <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="group min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>View Project Details</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>

                      {publicLive && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md text-xs font-medium text-white bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] hover:border-[#A1A8A5]/50 transition-colors whitespace-nowrap"
                        >
                          <span>Visit Live Site</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A8A5]" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Secondary Projects Grid */}
        {secondaryProjects.length > 0 && (
          <div className="pt-10 sm:pt-14">
            {showFeaturedRows && (
              <div className="text-xs font-medium text-[#A1A8A5] mb-6">
                More Web Concepts &amp; Builds
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {secondaryProjects.map((project) => {
                const publicLive = isPublicUrl(project.liveUrl);

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.3 }}
                    className="group bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 rounded-md overflow-hidden flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Inspect ${project.title}`}
                        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#080909] border-b border-[#292E2C] cursor-pointer text-left"
                      >
                        <ProjectPreviewMedia
                          project={project}
                          imageClassName="group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </button>

                      <div className="p-5 sm:p-6 space-y-2.5">
                        <div className="flex items-center justify-between text-xs font-mono text-[#A1A8A5]">
                          <span className="text-[#C8FF35]">{project.category}</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#C8FF35] transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#A1A8A5] leading-relaxed line-clamp-2">
                          {project.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 py-3.5 border-t border-[#292E2C] flex items-center justify-between gap-4 bg-[#111313]/50">
                      <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-mono text-[#A1A8A5] truncate">
                        {project.technologies.slice(0, 3).map((tech, tIdx) => (
                          <React.Fragment key={tech}>
                            <span>{tech}</span>
                            {tIdx < Math.min(project.technologies.length, 3) - 1 && (
                              <span className="text-[#292E2C]" aria-hidden="true">
                                /
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => onSelectProject(project)}
                          className="min-h-[40px] px-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8FF35] hover:underline cursor-pointer whitespace-nowrap"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        {publicLive && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title}`}
                            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-md border border-[#292E2C] text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 transition-colors"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
