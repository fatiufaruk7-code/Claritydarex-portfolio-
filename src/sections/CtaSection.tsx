import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

interface CtaSectionProps {
  onStartProjectClick: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onStartProjectClick }) => {
  return (
    <section className="py-20 bg-[#080909] border-t border-[#292E2C] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="bg-[#171A1A] border border-[#292E2C] rounded-2xl p-10 sm:p-16"
        >
          <div className="text-xs font-mono uppercase tracking-wider text-[#C8FF35] font-semibold mb-4">
            Let&rsquo;s Collaborate
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance">
            Have a project in mind?
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-[#A1A8A5] max-w-2xl mx-auto leading-relaxed">
            Let&rsquo;s turn your idea into a high-performance digital asset. Our lead engineer is ready to analyze your requirements and architect a high-impact solution.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStartProjectClick}
              id="cta-start-project-btn"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg text-base font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171A1A]"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
            </button>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg text-base font-medium text-white bg-[#202424] hover:bg-[#292E2C] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-all duration-150 active:scale-[0.98] whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#C8FF35]" strokeWidth={1.6} />
              <span>Direct Executive Email</span>
            </a>
          </div>

          <div className="mt-8 text-xs text-[#A1A8A5] font-mono">
            Average response time: &lt; 24 business hours
          </div>
        </motion.div>
      </div>
    </section>
  );
};
