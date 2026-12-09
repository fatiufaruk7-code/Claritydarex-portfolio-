import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PWAInstallButton } from '../components/PWAInstallButton';

interface HeroSectionProps {
  onGetStartedClick: () => void;
  onViewWorkClick: () => void;
}

const DEVELOPMENT_FOCUS = [
  {
    index: '01',
    title: 'Frontend Engineering',
    detail: 'HTML5, CSS3, JavaScript & clean component structure',
  },
  {
    index: '02',
    title: 'Interface & Responsive Design',
    detail: 'UI design with intentional spacing across mobile and desktop',
  },
  {
    index: '03',
    title: 'Shipping & Deployment',
    detail: 'Git & GitHub workflows, production hosting on Vercel',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onGetStartedClick,
  onViewWorkClick,
}) => {
  return (
    <section
      id="home"
      className="relative bg-[#080909] pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-[#292E2C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-end">
          
          {/* Left Column: Editorial Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.14em] text-[#A1A8A5]">
              <span className="text-[#C8FF35]">Computer Science Student &amp; Web Developer</span>
              <span className="text-[#292E2C]" aria-hidden="true">/</span>
              <span>Lagos, Nigeria</span>
            </div>

            <div className="space-y-4">
              <p className="text-base sm:text-lg font-medium text-[#A1A8A5]">
                Fatiu Faruk Olorundare
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#F5F5F5] tracking-[-0.03em] leading-[1.04] text-balance">
                Designing and building useful digital experiences for the web.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#A1A8A5] leading-relaxed max-w-xl">
              I focus on writing clear frontend code, crafting structured user interfaces, and shipping fast, dependable websites that solve real problems.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={onViewWorkClick}
                id="hero-view-projects-cta"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080909]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
              </button>

              <button
                onClick={onGetStartedClick}
                id="hero-contact-cta"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-sm font-medium text-[#F5F5F5] bg-[#171A1A] hover:bg-[#1e2222] border border-[#292E2C] hover:border-[#A1A8A5]/50 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35]"
              >
                <span>Contact Me</span>
              </button>

              <PWAInstallButton variant="hero" />
            </div>
          </motion.div>

          {/* Right Column: Clear View of Development Focus */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="bg-[#111313] border border-[#292E2C] rounded-lg p-6 sm:p-7">
              <div className="flex items-center justify-between pb-4 border-b border-[#292E2C]">
                <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#A1A8A5]">
                  Development Focus
                </span>
                <span className="text-xs font-mono text-[#C8FF35]">Clarity</span>
              </div>

              <div className="divide-y divide-[#292E2C]">
                {DEVELOPMENT_FOCUS.map((item) => (
                  <div key={item.index} className="py-4 first:pt-5 last:pb-4">
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-mono text-[#C8FF35] tabular-nums shrink-0">
                        {item.index}
                      </span>
                      <div>
                        <h2 className="text-sm font-semibold text-[#F5F5F5]">
                          {item.title}
                        </h2>
                        <p className="text-xs text-[#A1A8A5] mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#292E2C] flex items-center justify-between text-xs text-[#A1A8A5]">
                <a
                  href="https://www.instagram.com/farukfatiu?stkn=OW03andjamthMDd5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C8FF35] transition-colors"
                >
                  <span>@farukfatiu</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://claritydarex.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono hover:text-[#F5F5F5] transition-colors"
                >
                  <span>claritydarex.vercel.app</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
