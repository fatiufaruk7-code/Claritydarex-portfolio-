import React from 'react';
import { motion } from 'motion/react';

interface SkillEntry {
  index: string;
  name: string;
  context: string;
}

interface SkillGroup {
  category: string;
  items: SkillEntry[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Core Web & Frontend',
    items: [
      {
        index: '01',
        name: 'HTML5',
        context: 'Semantic document structure, accessible landmarks, and clean forms.',
      },
      {
        index: '02',
        name: 'CSS3',
        context: 'Modern layout systems with Flexbox, Grid, custom properties, and typography.',
      },
      {
        index: '03',
        name: 'JavaScript',
        context: 'Interactive DOM logic, form validation, async requests, and state updates.',
      },
    ],
  },
  {
    category: 'Interface & Layout',
    items: [
      {
        index: '04',
        name: 'Responsive Web Design',
        context: 'Fluid layouts engineered cleanly for mobile phones, tablets, and desktops.',
      },
      {
        index: '05',
        name: 'UI Design',
        context: 'Clear visual hierarchy, restrained color contrast, and intentional spacing.',
      },
    ],
  },
  {
    category: 'Workflow & Hosting',
    items: [
      {
        index: '06',
        name: 'Git & GitHub',
        context: 'Version tracking, clean commit history, and collaborative repository workflows.',
      },
      {
        index: '07',
        name: 'Website Deployment',
        context: 'Preparing production builds, environment configuration, and live domain setup.',
      },
      {
        index: '08',
        name: 'Vercel',
        context: 'Automated frontend deployments, previews, and production hosting.',
      },
    ],
  },
];

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 lg:py-28 bg-[#080909] border-b border-[#292E2C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Column Header */}
          <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-24">
            <div className="text-xs font-mono text-[#C8FF35]">
              02. Skills
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
              Technical Capabilities
            </h2>
            <p className="text-sm sm:text-[15px] text-[#A1A8A5] leading-relaxed">
              The core languages, interface practices, and deployment tools I use to take projects from concept to live production.
            </p>
          </div>

          {/* Right Column: Structured Editorial Rows */}
          <div className="lg:col-span-8 space-y-10">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category}>
                <div className="text-xs font-medium text-[#A1A8A5] pb-3 border-b border-[#292E2C]">
                  {group.category}
                </div>

                <div className="divide-y divide-[#292E2C] border-b border-[#292E2C]">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                    >
                      <div className="sm:col-span-5 flex items-baseline gap-3">
                        <span className="text-xs font-mono text-[#A1A8A5] group-hover:text-[#C8FF35] transition-colors tabular-nums shrink-0">
                          {skill.index}.
                        </span>
                        <h3 className="text-base font-semibold text-white group-hover:text-[#C8FF35] transition-colors">
                          {skill.name}
                        </h3>
                      </div>
                      <p className="sm:col-span-7 text-sm text-[#A1A8A5] leading-relaxed">
                        {skill.context}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
