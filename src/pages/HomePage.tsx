import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { ContactSection } from '../sections/ContactSection';
import { ProjectModal } from '../components/ProjectModal';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import type { ProjectItem } from '../types';

export const HomePage: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedProjectType, setSelectedProjectType] = useState<string>('Website Development');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartSimilarProject = (projectName: string) => {
    setSelectedProjectType(projectName);
    scrollToSection('contact');
  };

  return (
    <main id="main-content" className="w-full relative">
      {/* 1. Hero Section */}
      <HeroSection
        onGetStartedClick={() => scrollToSection('contact')}
        onViewWorkClick={() => scrollToSection('projects')}
      />

      {/* 2. About Section */}
      <AboutSection />

      {/* 3. Skills Section */}
      <SkillsSection />

      {/* 4. Projects Section */}
      <ProjectsSection onSelectProject={(proj) => setSelectedProject(proj)} />

      {/* 5. Contact Section */}
      <ContactSection selectedProjectType={selectedProjectType} />

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onStartSimilarProject={handleStartSimilarProject}
          />
        )}
      </AnimatePresence>

      {/* Direct WhatsApp Shortcut */}
      <FloatingWhatsApp />
    </main>
  );
};
