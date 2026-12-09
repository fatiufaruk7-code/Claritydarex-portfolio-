import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Layers, CheckCircle } from 'lucide-react';
import { TechIllustration } from '../components/TechIllustration';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { useSiteSettings } from '../context/SiteSettingsContext';

interface HeroSectionProps {
  onGetStartedClick: () => void;
  onViewWorkClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onGetStartedClick,
  onViewWorkClick,
}) => {
  const { settings } = useSiteSettings();

  const headline = settings.hero?.headline || 'Building Digital Solutions That Move Businesses Forward.';
  const subheadline =
    settings.hero?.description ||
    'Darex provides modern digital solutions designed to help businesses grow, improve their online presence, and operate more efficiently with resilient, custom software architecture.';
  const primaryCta = settings.hero?.primaryButtonText || 'Get Started';
  const secondaryCta = 'View Our Work';

  return (
    <section
      id="home"
      className="relative bg-[#080909] py-20 lg:py-28 overflow-hidden"
    >
      {/* Subtle architectural hairline grid */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#292E2C28_1px,transparent_1px),linear-gradient(to_bottom,#292E2C28_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_65%,transparent_100%)] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Hero Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-7"
          >
            {/* Unboxed editorial kicker */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono tracking-wider uppercase">
              <span className="text-[#C8FF35] font-semibold">Darex Digital</span>
              <span className="text-[#292E2C]" aria-hidden="true">/</span>
              <span className="text-[#A1A8A5]">Enterprise Web Engineering &amp; UI/UX</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.08] text-balance">
              {headline}
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#A1A8A5] leading-relaxed max-w-2xl font-normal">
              {subheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={onGetStartedClick}
                id="hero-primary-cta"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-sm sm:text-base font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080909]"
              >
                <span>{primaryCta}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
              </button>

              <button
                onClick={onViewWorkClick}
                id="hero-secondary-cta"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm sm:text-base font-medium text-white bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] hover:border-[#C8FF35]/50 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35]"
              >
                <Layers className="w-4 h-4 text-[#C8FF35]" strokeWidth={1.6} />
                <span>{secondaryCta}</span>
              </button>

              <PWAInstallButton variant="hero" />
            </div>

            {/* Trust Highlights */}
            <div className="pt-7 border-t border-[#292E2C] grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#C8FF35] shrink-0" strokeWidth={1.8} />
                <span className="text-xs sm:text-sm text-[#A1A8A5] font-medium">Bespoke Design</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#C8FF35] shrink-0" strokeWidth={1.8} />
                <span className="text-xs sm:text-sm text-[#A1A8A5] font-medium">Production Security</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#C8FF35] shrink-0" strokeWidth={1.8} />
                <span className="text-xs sm:text-sm text-[#A1A8A5] font-medium">Zero-Downtime Code</span>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 w-full mt-4 lg:mt-0"
          >
            <TechIllustration />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
