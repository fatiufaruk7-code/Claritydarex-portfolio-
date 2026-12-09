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
    detail: 'HTML5, CSS3, JavaScript & modular component architecture',
  },
  {
    index: '02',
    title: 'Interface & Responsive Design',
    detail: 'Structured layouts tuned for mobile ergonomics and desktop clarity',
  },
  {
    index: '03',
    title: 'Shipping & Deployment',
    detail: 'Git & GitHub workflows, production builds hosted on Vercel',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onGetStartedClick,
  onViewWorkClick,
}) => {
  return (
    <section
      id="home"
      className="relative bg-[#080909] pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-28 lg:pb-28 border-b border-[#292E2C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          {/* Left Column: High-Contrast Typographic Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 sm:space-y-7"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#A1A8A5]">
              <span className="text-[#C8FF35]">Computer Science Student &amp; Web Developer</span>
              <span className="text-[#292E2C]" aria-hidden="true">/</span>
              <span>Lagos, Nigeria</span>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <p className="text-base sm:text-lg font-medium text-[#A1A8A5]">
                Fatiu Faruk Olorundare
              </p>
              <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.85rem] font-bold text-white tracking-[-0.035em] leading-[1.04] text-balance">
                Designing and building useful digital experiences for the web.
              </h1>
            </div>

            <p className="text-base sm:text-[17px] text-[#A1A8A5] leading-[1.65] max-w-xl">
              I focus on writing clear frontend code, crafting structured user interfaces, and shipping fast, dependable websites that solve real problems.
            </p>

            {/* Primary & Secondary Actions (48px mobile touch targets) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onViewWorkClick}
                id="hero-view-projects-cta"
                className="group min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080909]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
              </button>

              <button
                onClick={onGetStartedClick}
                id="hero-contact-cta"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-medium text-white bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] hover:border-[#A1A8A5]/50 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35]"
              >
                <span>Contact Me</span>
              </button>

              <PWAInstallButton variant="hero" />
            </div>
          </motion.div>

          {/* Right Column: Architectural Development Focus Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="bg-[#171A1A] border border-[#292E2C] rounded-md p-6 sm:p-7">
              <div className="flex items-center justify-between pb-4 border-b border-[#292E2C]">
                <span className="text-xs font-medium text-[#A1A8A5]">
                  Development Focus
                </span>
                <span className="text-xs font-mono text-[#C8FF35]">Clarity</span>
              </div>

              <div className="divide-y divide-[#292E2C]">
                {DEVELOPMENT_FOCUS.map((item) => (
                  <div key={item.index} className="py-4 first:pt-5 last:pb-4">
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-mono text-[#C8FF35] tabular-nums shrink-0">
                        {item.index}.
                      </span>
                      <div>
                        <h2 className="text-sm font-semibold text-white">
                          {item.title}
                        </h2>
                        <p className="text-xs sm:text-[13px] text-[#A1A8A5] mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#292E2C] flex flex-wrap items-center justify-between gap-3 text-xs text-[#A1A8A5]">
                <a
                  href="https://www.instagram.com/farukfatiu?stkn=OW03andjamthMDd5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1 hover:text-[#C8FF35] transition-colors"
                >
                  <span>@farukfatiu</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://claritydarex.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1 font-mono hover:text-white transition-colors"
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
