import React from 'react';
import { motion } from 'motion/react';
import { Target, Award, Users2, CheckCircle2 } from 'lucide-react';
import { COMPANY_STATS } from '../data/company';
import { ClassicIcon } from '../components/ClassicIcon';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#111313] border-t border-[#292E2C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl mb-14"
        >
          <div className="text-xs font-mono uppercase tracking-wider text-[#C8FF35] font-semibold mb-3">
            About Darex
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Engineered to Solve Real Business Challenges Through Digital Precision.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#A1A8A5] leading-relaxed">
            Darex is a dedicated web design and development practice based in Lagos, Nigeria. Founded and led by Faruk Fatiu, we build custom digital solutions that bridge business goals with clean, reliable, and high-performance software architecture.
          </p>
        </motion.div>

        {/* 3 Pillars of Approach */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.3, delay: 0 }}
            className="group bg-[#171A1A] border border-[#292E2C] rounded-xl p-7 hover:border-[#C8FF35]/50 transition-colors duration-200"
          >
            <ClassicIcon icon={Target} size="lg" variant="sapphire" strokeWidth={1.5} className="mb-5" />
            <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-[#C8FF35] transition-colors">
              Problem-First Engineering
            </h3>
            <p className="text-sm text-[#A1A8A5] leading-relaxed">
              We do not impose cookie-cutter templates. Every layout, user interaction, and data workflow is specifically structured to eliminate bottlenecks and convert visitors into clients.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.3, delay: 0.06 }}
            className="group bg-[#171A1A] border border-[#292E2C] rounded-xl p-7 hover:border-[#C8FF35]/50 transition-colors duration-200"
          >
            <ClassicIcon icon={Award} size="lg" variant="platinum" strokeWidth={1.5} className="mb-5" />
            <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-[#C8FF35] transition-colors">
              Uncompromising Quality
            </h3>
            <p className="text-sm text-[#A1A8A5] leading-relaxed">
              From sub-second page delivery to strict accessibility standards and bulletproof type safety, we treat digital craftsmanship as an exacting standard, never an afterthought.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.3, delay: 0.12 }}
            className="group bg-[#171A1A] border border-[#292E2C] rounded-xl p-7 hover:border-[#C8FF35]/50 transition-colors duration-200"
          >
            <ClassicIcon icon={Users2} size="lg" variant="emerald" strokeWidth={1.5} className="mb-5" />
            <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-[#C8FF35] transition-colors">
              Direct Client Partnership
            </h3>
            <p className="text-sm text-[#A1A8A5] leading-relaxed">
              You communicate and build directly with your lead developer. Transparent milestones, rapid feedback cycles, and thorough testing ensure your project is delivered right.
            </p>
          </motion.div>
        </div>

        {/* Engineering Standards & Benchmarks */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.35 }}
          className="bg-[#171A1A] border border-[#292E2C] rounded-xl p-7 sm:p-10"
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#292E2C] pb-4">
            <span className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] font-semibold">
              Our Technical Benchmarks &amp; Standards
            </span>
            <span className="text-xs font-mono text-[#C8FF35] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>100% Truth in Engineering</span>
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 lg:divide-x divide-[#292E2C]">
            {COMPANY_STATS.map((stat, index) => (
              <div
                key={index}
                className={`flex flex-col ${index > 0 ? 'pt-6 sm:pt-0 lg:pl-8' : ''}`}
              >
                <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-mono tracking-tight text-[#C8FF35] tabular-nums">
                  {stat.value}
                </span>
                <span className="mt-2.5 text-base font-semibold text-white">
                  {stat.label}
                </span>
                <span className="mt-1 text-xs text-[#A1A8A5] leading-normal">
                  {stat.sublabel}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
