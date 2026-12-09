import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Smartphone, Monitor, Share2, PlusSquare, CheckCircle2, Download } from 'lucide-react';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  isInstallable: boolean;
  onTriggerInstall: () => Promise<boolean>;
  initialTab?: 'ios' | 'android' | 'desktop';
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  isOpen,
  onClose,
  isInstallable,
  onTriggerInstall,
  initialTab = 'android',
}) => {
  const [activeTab, setActiveTab] = useState<'ios' | 'android' | 'desktop'>(initialTab);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg bg-[#111313] border-t sm:border border-[#292E2C] rounded-t-xl sm:rounded-lg shadow-2xl shadow-black/80 overflow-hidden sm:my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-[#292E2C] bg-[#080909] flex items-start justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Install Clarity Portfolio
              </h3>
              <p className="text-xs text-[#A1A8A5] mt-0.5">
                Add directly to your home screen or desktop
              </p>
            </div>

            <button
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] -mt-2 -mr-2 flex items-center justify-center rounded-md text-[#A1A8A5] hover:text-white hover:bg-[#171A1A] transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {isInstallable && (
            <div className="mx-5 sm:mx-6 mt-5 p-4 rounded-md bg-[#171A1A] border border-[#C8FF35]/40 flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-white">Ready for Installation</div>
                <div className="text-xs text-[#A1A8A5]">Open your device&rsquo;s native install prompt.</div>
              </div>
              <button
                onClick={async () => {
                  const success = await onTriggerInstall();
                  if (success) onClose();
                }}
                className="shrink-0 min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Install Now</span>
              </button>
            </div>
          )}

          <div className="p-5 sm:p-6">
            <div className="text-xs font-medium text-[#A1A8A5] mb-3">
              Installation Instructions by Device
            </div>

            <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#080909] border border-[#292E2C] rounded-md mb-5">
              <button
                onClick={() => setActiveTab('android')}
                className={`min-h-[40px] py-2 px-2 text-xs font-semibold rounded-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'android'
                    ? 'bg-[#C8FF35] text-[#080909]'
                    : 'text-[#A1A8A5] hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Android</span>
              </button>
              <button
                onClick={() => setActiveTab('ios')}
                className={`min-h-[40px] py-2 px-2 text-xs font-semibold rounded-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'ios'
                    ? 'bg-[#C8FF35] text-[#080909]'
                    : 'text-[#A1A8A5] hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>iPhone</span>
              </button>
              <button
                onClick={() => setActiveTab('desktop')}
                className={`min-h-[40px] py-2 px-2 text-xs font-semibold rounded-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'desktop'
                    ? 'bg-[#C8FF35] text-[#080909]'
                    : 'text-[#A1A8A5] hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Desktop</span>
              </button>
            </div>

            {activeTab === 'ios' && (
              <div className="space-y-3 bg-[#171A1A] border border-[#292E2C] rounded-md p-4">
                <div className="flex items-start gap-3 text-xs text-[#A1A8A5]">
                  <span className="font-mono text-[#C8FF35] font-bold shrink-0">01.</span>
                  <div>
                    In Safari, tap the <strong className="text-white">Share</strong> icon (
                    <Share2 className="w-3.5 h-3.5 inline mx-0.5 text-[#C8FF35]" />) in the bottom bar.
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs text-[#A1A8A5]">
                  <span className="font-mono text-[#C8FF35] font-bold shrink-0">02.</span>
                  <div>
                    Select <strong className="text-white">Add to Home Screen</strong> (
                    <PlusSquare className="w-3.5 h-3.5 inline mx-0.5 text-[#C8FF35]" />).
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs text-[#A1A8A5]">
                  <span className="font-mono text-[#C8FF35] font-bold shrink-0">03.</span>
                  <div>
                    Tap <strong className="text-white">Add</strong> to place Clarity on your home screen.
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'android' && (
              <div className="space-y-3 bg-[#171A1A] border border-[#292E2C] rounded-md p-4">
                <div className="flex items-start gap-3 text-xs text-[#A1A8A5]">
                  <span className="font-mono text-[#C8FF35] font-bold shrink-0">01.</span>
                  <div>
                    In Chrome, tap the <strong className="text-white">Install App</strong> prompt or the browser menu (<strong className="text-white">⋮</strong>).
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs text-[#A1A8A5]">
                  <span className="font-mono text-[#C8FF35] font-bold shrink-0">02.</span>
                  <div>
                    Select <strong className="text-white">Install app</strong> or <strong className="text-white">Add to Home screen</strong>.
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs text-[#A1A8A5]">
                  <span className="font-mono text-[#C8FF35] font-bold shrink-0">03.</span>
                  <div>
                    Confirm installation to run standalone with offline caching.
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'desktop' && (
              <div className="space-y-3 bg-[#171A1A] border border-[#292E2C] rounded-md p-4">
                <div className="flex items-start gap-3 text-xs text-[#A1A8A5]">
                  <span className="font-mono text-[#C8FF35] font-bold shrink-0">01.</span>
                  <div>
                    Click the <strong className="text-white">Install icon</strong> on the right side of the browser address bar.
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs text-[#A1A8A5]">
                  <span className="font-mono text-[#C8FF35] font-bold shrink-0">02.</span>
                  <div>
                    Choose <strong className="text-white">Install</strong> to open Clarity in its own desktop window.
                  </div>
                </div>
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-[#292E2C] grid grid-cols-2 gap-2 text-[11px] text-[#A1A8A5] font-mono">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C8FF35] shrink-0" />
                <span>Offline Caching</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C8FF35] shrink-0" />
                <span>Standalone View</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#080909] border-t border-[#292E2C] flex items-center justify-end">
            <button
              onClick={onClose}
              className="min-h-[42px] px-4 py-2 rounded-md text-xs font-semibold text-white bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] transition-colors cursor-pointer"
            >
              Got it
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
