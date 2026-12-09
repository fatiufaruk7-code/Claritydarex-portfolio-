import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PWAInstallButton } from './PWAInstallButton';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'skills', label: 'Skills', index: '03' },
  { id: 'projects', label: 'Projects', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const scrollPosition = window.scrollY + 180;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`sticky top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
        isScrolled
          ? 'bg-[#080909]/95 backdrop-blur-md border-[#292E2C]'
          : 'bg-[#080909]/90 backdrop-blur-sm border-[#292E2C]/50'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between gap-8 h-14 md:h-16">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] rounded-xs whitespace-nowrap shrink-0 py-1"
            id="navbar-brand-link"
          >
            <BrandLogo size="sm" />
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] rounded-xs ${
                    isActive
                      ? 'text-white'
                      : 'text-[#A1A8A5] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-0 right-0 h-[1.5px] bg-[#C8FF35]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (Desktop) / Compact Touch Drawer Trigger (Mobile) */}
          <div className="flex items-center shrink-0">
            <button
              onClick={() => handleNavClick('contact')}
              id="navbar-primary-cta"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080909]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 text-white hover:text-[#C8FF35] transition-colors cursor-pointer"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Touch Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-dropdown"
          className="md:hidden bg-[#080909] border-t border-b border-[#292E2C] px-5 pt-2 pb-6"
        >
          <nav className="flex flex-col divide-y divide-[#292E2C]" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`min-h-[48px] text-left py-3 text-base font-medium transition-colors flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'text-[#C8FF35]'
                      : 'text-[#A1A8A5] hover:text-white'
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#A1A8A5] tabular-nums">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {isActive && (
                    <span className="text-xs font-mono text-[#C8FF35]">Active</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="pt-4 mt-2 border-t border-[#292E2C] space-y-2.5">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] transition-colors cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </button>
            <PWAInstallButton variant="mobile-nav" />
          </div>
        </div>
      )}
    </header>
  );
};
