import React from 'react';
import { ArrowUp, Github, Twitter, Instagram, MessageCircle, Globe, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { BrandLogo } from './BrandLogo';
import { PWAInstallButton } from './PWAInstallButton';
import { useSiteSettings } from '../context/SiteSettingsContext';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToSection }) => {
  const { settings } = useSiteSettings();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = {
    github: settings.socialMedia?.github?.trim() || COMPANY_INFO.socialLinks.github || '',
    twitter: settings.socialMedia?.twitter?.trim() || COMPANY_INFO.socialLinks.twitter || '',
    instagram:
      settings.socialMedia?.instagram?.trim() ||
      COMPANY_INFO.socialLinks.instagram ||
      'https://www.instagram.com/farukfatiu?stkn=OW03andjamthMDd5',
    whatsapp:
      settings.socialMedia?.whatsapp?.trim() ||
      COMPANY_INFO.socialLinks.whatsapp ||
      'https://wa.me/2348137941486',
  };

  return (
    <footer className="bg-[#080909] border-t border-[#292E2C] pt-16 pb-12 text-[#A1A8A5] text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#292E2C]">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo size="md" />
            <p className="text-[#A1A8A5] text-sm leading-relaxed max-w-sm">
              {settings.footer?.description ||
                'Building digital solutions that move businesses forward. Full-cycle engineering, modern design, and enterprise-grade web development.'}
            </p>
            <div className="pt-2 flex items-center gap-2.5">
              {socialLinks.github && (
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-lg bg-[#171A1A] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 hover:bg-[#202424] transition-colors duration-150"
                >
                  <Github className="w-4 h-4" strokeWidth={1.5} />
                </a>
              )}
              {socialLinks.twitter && (
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="w-9 h-9 rounded-lg bg-[#171A1A] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 hover:bg-[#202424] transition-colors duration-150"
                >
                  <Twitter className="w-4 h-4" strokeWidth={1.5} />
                </a>
              )}
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="w-9 h-9 rounded-lg bg-[#171A1A] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 hover:bg-[#202424] transition-colors duration-150"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href={
                  socialLinks.whatsapp.startsWith('http')
                    ? socialLinks.whatsapp
                    : `https://wa.me/${socialLinks.whatsapp.replace(/[^0-9]/g, '')}`
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-lg bg-[#171A1A] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 hover:bg-[#202424] transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-4">
              Navigation
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onScrollToSection('home')}
                  className="hover:text-[#C8FF35] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('about')}
                  className="hover:text-[#C8FF35] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('services')}
                  className="hover:text-[#C8FF35] transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('projects')}
                  className="hover:text-[#C8FF35] transition-colors cursor-pointer"
                >
                  Case Studies
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('why-darex')}
                  className="hover:text-[#C8FF35] transition-colors cursor-pointer"
                >
                  Why Darex
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('contact')}
                  className="hover:text-[#C8FF35] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services list */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-4">
              Expertise
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onScrollToSection('services')}
                  className="hover:text-[#C8FF35] transition-colors cursor-pointer"
                >
                  Website Development
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('services')}
                  className="hover:text-[#C8FF35] transition-colors cursor-pointer"
                >
                  UI/UX &amp; Design Systems
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('services')}
                  className="hover:text-[#C8FF35] transition-colors cursor-pointer"
                >
                  E-commerce Platforms
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('services')}
                  className="hover:text-[#C8FF35] transition-colors cursor-pointer"
                >
                  Corporate Portals
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('services')}
                  className="hover:text-[#C8FF35] transition-colors cursor-pointer"
                >
                  Maintenance &amp; Support
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-4">
              Office
            </div>
            <ul className="space-y-2.5 text-sm">
              <li className="text-white font-medium">{settings.general?.location || COMPANY_INFO.location}</li>
              <li>
                <a href={`mailto:${settings.contact?.email || COMPANY_INFO.email}`} className="hover:text-[#C8FF35] transition-colors">
                  {settings.contact?.email || COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <a href={`tel:${settings.contact?.phone || COMPANY_INFO.phone}`} className="font-mono hover:text-[#C8FF35] transition-colors">
                  {settings.contact?.phone || COMPANY_INFO.phoneFormatted}
                </a>
              </li>
              <li className="pt-0.5">
                <a
                  href={COMPANY_INFO.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8FF35] hover:underline transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Darex Website</span>
                  <ExternalLink className="w-3 h-3 opacity-80" strokeWidth={1.5} />
                </a>
              </li>
              <li className="pt-2">
                <PWAInstallButton variant="footer" />
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A8A5]">
          <div>
            &copy; {new Date().getFullYear()} {settings.footer?.copyrightText || 'Darex Digital Systems. All rights reserved.'}
          </div>

          <div className="flex items-center gap-6">
            <span>Enterprise Quality &amp; Security</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-white hover:text-[#C8FF35] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
