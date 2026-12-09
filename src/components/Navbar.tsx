import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Globe, ExternalLink } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PWAInstallButton } from './PWAInstallButton';
import { COMPANY_INFO } from '../data/company';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'why-darex', label: 'Why Darex' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      // Determine active section based on scroll position
      const scrollPosition = window.scrollY + 140;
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
          : 'bg-[#080909]/80 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-16">
          {/* Brand Zone */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] rounded-lg whitespace-nowrap shrink-0"
            id="navbar-brand-link"
          >
            <BrandLogo size="sm" showSublabel={false} />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] rounded-md ${
                    isActive
                      ? 'text-[#C8FF35]'
                      : 'text-[#A1A8A5] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-[#C8FF35] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <PWAInstallButton variant="header" />

            <a
              href={COMPANY_INFO.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              title="Visit Darex Official Website"
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#A1A8A5] hover:text-white bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-[#C8FF35]" strokeWidth={1.6} />
              <span>Darex Website</span>
              <ExternalLink className="w-3 h-3 opacity-60" strokeWidth={1.6} />
            </a>

            <button
              onClick={() => handleNavClick('contact')}
              id="navbar-get-started-btn"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080909]"
            >
              <span>Get Started</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-lg bg-[#171A1A] border border-[#292E2C] text-white hover:border-[#C8FF35]/50 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-dropdown"
          className="md:hidden bg-[#111313] border-t border-b border-[#292E2C] px-4 pt-3 pb-6 shadow-2xl"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#171A1A] text-[#C8FF35] border border-[#292E2C]'
                      : 'text-[#A1A8A5] hover:text-white hover:bg-[#171A1A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF35]" />}
                </button>
              );
            })}

            <div className="pt-4 mt-2 border-t border-[#292E2C] space-y-2.5">
              <PWAInstallButton variant="mobile-nav" />

              <a
                href={COMPANY_INFO.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-medium text-white bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#C8FF35]" strokeWidth={1.6} />
                <span>Visit Darex (claritydarex.vercel.app)</span>
                <ExternalLink className="w-3 h-3 opacity-70" strokeWidth={1.6} />
              </a>

              <button
                onClick={() => handleNavClick('contact')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] transition-colors"
              >
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
