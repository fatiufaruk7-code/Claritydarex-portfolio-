import React, { useState } from 'react';
import { motion } from 'motion/react';
import { WifiOff, RefreshCw, AlertCircle, CheckCircle2, Phone, Mail, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

interface OfflineFallbackProps {
  onRetry?: () => Promise<boolean> | void;
  onBrowseCachedAnyway?: () => void;
}

export const OfflineFallback: React.FC<OfflineFallbackProps> = ({
  onRetry,
  onBrowseCachedAnyway,
}) => {
  const [isChecking, setIsChecking] = useState(false);
  const [checkResult, setCheckResult] = useState<'idle' | 'failed' | 'restored'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleRetry = async () => {
    setIsChecking(true);
    setCheckResult('idle');
    setErrorMessage(null);

    try {
      const browserOnline = typeof navigator !== 'undefined' ? navigator.onLine : false;

      if (!browserOnline) {
        await new Promise((resolve) => setTimeout(resolve, 600));
        setCheckResult('failed');
        setErrorMessage('Device indicates no network connection. Please check your Wi-Fi or mobile data.');
        setIsChecking(false);
        return;
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      try {
        await fetch(`/favicon.ico?_t=${Date.now()}`, {
          method: 'HEAD',
          cache: 'no-store',
          signal: controller.signal,
        });
        clearTimeout(timeoutId);

        setCheckResult('restored');
        if (onRetry) {
          await onRetry();
        } else {
          setTimeout(() => {
            window.location.reload();
          }, 500);
        }
      } catch {
        clearTimeout(timeoutId);
        setCheckResult('failed');
        setErrorMessage('Network probe timed out. Internet connection appears unreachable.');
      }
    } catch {
      setCheckResult('failed');
      setErrorMessage('Unable to re-establish connection. Please try again.');
    } finally {
      setIsChecking(false);
    }
  };

  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-5 sm:px-8 py-16 bg-[#080909]">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="w-full max-w-2xl"
      >
        <div className="bg-[#111313] border border-[#292E2C] rounded-md p-6 sm:p-10">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6 pb-5 border-b border-[#292E2C]">
            <div className="text-xs font-mono text-amber-400 font-medium">
              Offline Mode &middot; Network Disconnected
            </div>
            <div className="text-xs font-mono text-[#A1A8A5]">
              Clarity Portfolio
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6">
            <div className="w-12 h-12 rounded-md bg-[#171A1A] border border-[#292E2C] flex items-center justify-center shrink-0">
              <WifiOff className="w-6 h-6 text-amber-400" strokeWidth={1.6} />
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                You are currently offline
              </h1>
              <p className="mt-1 text-sm text-[#A1A8A5] leading-relaxed">
                Cannot reach the network right now. Submitting contact requests requires an active internet connection.
              </p>
            </div>
          </div>

          {checkResult === 'failed' && (
            <div className="p-3.5 mb-6 rounded-md bg-rose-950/40 border border-rose-500/50 text-rose-200 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
              <div>
                <strong className="font-semibold block text-white">Connection probe failed</strong>
                {errorMessage || 'Still offline. Please check your connection and try again.'}
              </div>
            </div>
          )}

          {checkResult === 'restored' && (
            <div className="p-3.5 mb-6 rounded-md bg-[#171A1A] border border-[#C8FF35]/50 text-white text-xs flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#C8FF35]" />
              <span>Connection restored. Loading application...</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button
              onClick={handleRetry}
              disabled={isChecking}
              id="offline-retry-btn"
              className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md font-semibold text-sm text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isChecking ? 'animate-spin' : ''}`} />
              <span>{isChecking ? 'Checking Connection...' : 'Retry Connection'}</span>
            </button>

            <button
              onClick={handleReload}
              id="offline-reload-btn"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md font-medium text-sm text-white bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] transition-colors cursor-pointer"
            >
              <span>Reload Page</span>
            </button>

            {onBrowseCachedAnyway && (
              <button
                onClick={onBrowseCachedAnyway}
                id="offline-browse-cached-btn"
                className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md font-medium text-xs text-[#C8FF35] bg-[#171A1A] hover:bg-[#202424] border border-[#292E2C] transition-colors cursor-pointer"
              >
                <span>View Cached Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-[#292E2C]">
            <div className="text-xs text-[#A1A8A5] mb-3">
              Direct Contact Details
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center gap-3 p-3 rounded-md bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 text-[#A1A8A5] hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C8FF35] shrink-0" />
                <div className="truncate">
                  <div className="text-[11px] text-[#A1A8A5]">Telephone</div>
                  <div className="font-semibold text-white">{COMPANY_INFO.phoneFormatted}</div>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 p-3 rounded-md bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 text-[#A1A8A5] hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C8FF35] shrink-0" />
                <div className="truncate">
                  <div className="text-[11px] text-[#A1A8A5]">Email</div>
                  <div className="font-semibold text-white truncate">{COMPANY_INFO.email}</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
