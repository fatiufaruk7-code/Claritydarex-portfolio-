import React, { useState } from 'react';
import { motion } from 'motion/react';
import { WifiOff, RefreshCw, AlertCircle, CheckCircle2, Phone, Mail, ArrowRight, ShieldAlert, Database, Globe } from 'lucide-react';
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
        await new Promise((resolve) => setTimeout(resolve, 800));
        setCheckResult('failed');
        setErrorMessage('Device indicates no network connection. Please check your Wi-Fi, Ethernet, or mobile data.');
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
          }, 600);
        }
      } catch {
        clearTimeout(timeoutId);
        setCheckResult('failed');
        setErrorMessage('Network probe timed out. Internet connection appears unstable or unreachable.');
      }
    } catch {
      setCheckResult('failed');
      setErrorMessage('Unable to re-establish connection. Please try again in a moment.');
    } finally {
      setIsChecking(false);
    }
  };

  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 relative overflow-hidden bg-[#080909]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-2xl"
      >
        <div className="bg-[#171A1A] border border-[#292E2C] rounded-2xl p-6 sm:p-10">
          
          {/* Status Header */}
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6 pb-6 border-b border-[#292E2C]">
            <div className="text-xs font-mono text-amber-400 font-semibold uppercase tracking-wider">
              Offline Mode &middot; Network Disconnected
            </div>
            <div className="text-xs font-mono text-[#A1A8A5]">
              App Status: Standalone Local
            </div>
          </div>

          {/* Icon & Title Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6">
            <div className="w-14 h-14 rounded-xl bg-[#202424] border border-[#292E2C] flex items-center justify-center shrink-0">
              <WifiOff className="w-7 h-7 text-amber-400" strokeWidth={1.6} />
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                You are currently offline
              </h1>
              <p className="mt-1 text-sm text-[#A1A8A5] leading-relaxed">
                Darex cannot reach the internet right now. Real-time inquiry submissions require an active connection.
              </p>
            </div>
          </div>

          {/* System Diagnostics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
            <div className="p-3.5 rounded-xl bg-[#111313] border border-[#292E2C]">
              <div className="flex items-center gap-2 text-xs font-semibold text-white mb-1">
                <Globe className="w-3.5 h-3.5 text-amber-400" />
                <span>Network Link</span>
              </div>
              <p className="text-xs text-amber-300 font-mono">Offline / Unreachable</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#111313] border border-[#292E2C]">
              <div className="flex items-center gap-2 text-xs font-semibold text-white mb-1">
                <Database className="w-3.5 h-3.5 text-[#C8FF35]" />
                <span>PWA Local Shell</span>
              </div>
              <p className="text-xs text-[#C8FF35] font-mono">Cached &amp; Intact</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#111313] border border-[#292E2C]">
              <div className="flex items-center gap-2 text-xs font-semibold text-white mb-1">
                <ShieldAlert className="w-3.5 h-3.5 text-[#A1A8A5]" />
                <span>Form Sync</span>
              </div>
              <p className="text-xs text-[#A1A8A5] font-mono">Standby</p>
            </div>
          </div>

          {/* Feedback message banner */}
          {checkResult === 'failed' && (
            <div className="p-3.5 mb-6 rounded-xl bg-rose-950/40 border border-rose-500/50 text-rose-200 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
              <div>
                <strong className="font-semibold block text-white">Connection probe failed</strong>
                {errorMessage || 'Still offline. Please check your network connection and try again.'}
              </div>
            </div>
          )}

          {checkResult === 'restored' && (
            <div className="p-3.5 mb-6 rounded-xl bg-[#202424] border border-[#C8FF35]/50 text-white text-xs flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#C8FF35]" />
              <span>Connection re-established! Restoring live application...</span>
            </div>
          )}

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button
              onClick={handleRetry}
              disabled={isChecking}
              id="offline-retry-btn"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-sm text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] active:scale-[0.98] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isChecking ? 'animate-spin' : ''}`} />
              <span>{isChecking ? 'Checking Connection...' : 'Retry Connection'}</span>
            </button>

            <button
              onClick={handleReload}
              id="offline-reload-btn"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg font-medium text-sm text-white bg-[#202424] hover:bg-[#292E2C] border border-[#292E2C] transition-colors cursor-pointer"
            >
              <span>Reload Page</span>
            </button>

            {onBrowseCachedAnyway && (
              <button
                onClick={onBrowseCachedAnyway}
                id="offline-browse-cached-btn"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-lg font-medium text-xs text-[#C8FF35] bg-[#111313] hover:bg-[#202424] border border-[#292E2C] transition-colors cursor-pointer"
              >
                <span>View Cached Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Emergency Direct Contact Details */}
          <div className="mt-8 pt-6 border-t border-[#292E2C]">
            <div className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] mb-3">
              Need Direct Assistance While Offline?
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#111313] border border-[#292E2C] hover:border-[#C8FF35]/50 text-[#A1A8A5] hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-[#202424] border border-[#292E2C] flex items-center justify-center text-[#C8FF35] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <div className="text-[11px] text-[#A1A8A5]">Direct Telephone Call</div>
                  <div className="font-semibold text-white">{COMPANY_INFO.phoneFormatted}</div>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#111313] border border-[#292E2C] hover:border-[#C8FF35]/50 text-[#A1A8A5] hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-[#202424] border border-[#292E2C] flex items-center justify-center text-[#C8FF35] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <div className="text-[11px] text-[#A1A8A5]">Direct Email</div>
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
