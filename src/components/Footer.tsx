import React from 'react';
import { ArrowUp, ArrowUpRight, Github, Twitter, Instagram, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { BrandLogo } from './BrandLogo';
import { PWAInstallButton } from './PWAInstallButton';
import { useSiteSettings } from '../context/SiteSettingsContext';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

const FOOTER_NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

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
    <footer className="bg-[#080909] pt-14 sm:pt-16 pb-10 sm:pb-12 text-[#A1A8A5] text-sm">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#292E2C]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo size="md" />
            <p className="text-[#A1A8A5] text-sm leading-relaxed max-w-sm">
              Personal portfolio of Fatiu Faruk Olorundare &mdash; Computer Science student and web developer building clean, responsive digital experiences.
            </p>
            <div className="pt-2 flex items-center gap-2">
              {socialLinks.github && (
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="min-w-[44px] min-h-[44px] rounded-md bg-[#111313] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 transition-colors"
                >
                  <Github className="w-4 h-4" strokeWidth={1.5} />
                </a>
              )}
              {socialLinks.twitter && (
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X / Twitter"
                  className="min-w-[44px] min-h-[44px] rounded-md bg-[#111313] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 transition-colors"
                >
                  <Twitter className="w-4 h-4" strokeWidth={1.5} />
                </a>
              )}
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (@farukfatiu)"
                className="min-w-[44px] min-h-[44px] rounded-md bg-[#111313] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 transition-colors"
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
                className="min-w-[44px] min-h-[44px] rounded-md bg-[#111313] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <div className="text-xs font-medium text-white mb-4">
              Navigation
            </div>
            <ul className="space-y-1 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onScrollToSection(item.id)}
                    className="py-1.5 hover:text-[#C8FF35] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Links Column */}
          <div className="md:col-span-4">
            <div className="text-xs font-medium text-white mb-4">
              Direct Details
            </div>
            <ul className="space-y-2 text-sm">
              <li className="text-white py-0.5">Lagos, Nigeria</li>
              <li>
                <a
                  href={`mailto:${settings.contact?.email || COMPANY_INFO.email}`}
                  className="inline-block py-0.5 hover:text-[#C8FF35] transition-colors"
                >
                  {settings.contact?.email || COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${settings.contact?.phone || COMPANY_INFO.phone}`}
                  className="inline-block py-0.5 font-mono hover:text-[#C8FF35] transition-colors"
                >
                  {settings.contact?.phone || COMPANY_INFO.phoneFormatted}
                </a>
              </li>
              <li>
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-0.5 text-[#C8FF35] hover:underline text-xs font-medium"
                >
                  <span>Instagram: @farukfatiu</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-0.5 text-xs font-mono hover:text-white transition-colors"
                >
                  <span>claritydarex.vercel.app</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li className="pt-1">
                <PWAInstallButton variant="footer" />
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A8A5]">
          <div>
            &copy; {new Date().getFullYear()} Fatiu Faruk Olorundare &middot; Clarity
          </div>

          <button
            onClick={scrollToTop}
            className="min-h-[40px] px-2 inline-flex items-center gap-1.5 text-white hover:text-[#C8FF35] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
