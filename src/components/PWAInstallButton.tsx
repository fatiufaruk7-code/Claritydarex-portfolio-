import React, { useState } from 'react';
import { Download, ArrowDownToLine } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { PWAInstallModal } from './PWAInstallModal';

interface PWAInstallButtonProps {
  variant?: 'header' | 'mobile-nav' | 'hero' | 'footer' | 'floating';
  className?: string;
  onInstalled?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
  className = '',
  onInstalled,
}) => {
  const { isInstallable, isInstalled, isStandalone, isIOS, install } = usePWAInstall();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // If already installed and running in standalone mode, hide the button
  if (isInstalled || isStandalone) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        if (onInstalled) onInstalled();
        return;
      }
    }
    setIsModalOpen(true);
  };

  const initialTab = isIOS ? 'ios' : 'android';

  return (
    <>
      {variant === 'header' && (
        <button
          onClick={handleClick}
          id="pwa-install-header-btn"
          title="Install Darex App on your device"
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#A1A8A5] hover:text-white bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${className}`}
        >
          <ArrowDownToLine className="w-3.5 h-3.5 text-[#C8FF35]" strokeWidth={1.8} />
          <span>Install App</span>
        </button>
      )}

      {variant === 'mobile-nav' && (
        <button
          onClick={handleClick}
          id="pwa-install-mobile-btn"
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-medium text-white bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] transition-colors ${className}`}
        >
          <ArrowDownToLine className="w-4 h-4 text-[#C8FF35]" strokeWidth={1.8} />
          <span>Install Darex App</span>
        </button>
      )}

      {variant === 'hero' && (
        <button
          onClick={handleClick}
          id="pwa-install-hero-btn"
          className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg font-medium text-sm text-[#A1A8A5] hover:text-white bg-[#111313] hover:bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-colors cursor-pointer whitespace-nowrap ${className}`}
        >
          <ArrowDownToLine className="w-4 h-4 text-[#C8FF35]" strokeWidth={1.8} />
          <span>Install App</span>
        </button>
      )}

      {variant === 'footer' && (
        <button
          onClick={handleClick}
          id="pwa-install-footer-btn"
          className={`inline-flex items-center gap-1.5 text-xs text-[#C8FF35] hover:underline transition-colors font-medium cursor-pointer ${className}`}
        >
          <Download className="w-3.5 h-3.5" />
          <span>Install Progressive Web App</span>
        </button>
      )}

      {variant === 'floating' && (
        <button
          onClick={handleClick}
          id="pwa-install-floating-btn"
          className={`fixed bottom-24 right-5 z-40 flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C8FF35] hover:bg-[#d6ff66] text-[#080909] font-semibold text-xs shadow-xl transition-colors cursor-pointer ${className}`}
        >
          <ArrowDownToLine className="w-4 h-4" />
          <span>Install App</span>
        </button>
      )}

      {/* Guided installation instructions modal */}
      <PWAInstallModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isInstallable={isInstallable}
        onTriggerInstall={install}
        initialTab={initialTab}
      />
    </>
  );
};
