import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface OfflineIndicatorProps {
  hideBottomBanner?: boolean;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ hideBottomBanner = false }) => {
  const isOnline = useOnlineStatus();
  const [showRestored, setShowRestored] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (!isOnline) {
      setWasOffline(true);
    } else if (wasOffline) {
      setShowRestored(true);
      const timer = setTimeout(() => {
        setShowRestored(false);
        setWasOffline(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isOnline, wasOffline]);

  if (isOnline && !showRestored) {
    return null;
  }

  if (showRestored) {
    return (
      <div
        id="pwa-connection-restored"
        className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#171A1A] border border-[#C8FF35]/60 text-white text-xs font-medium shadow-2xl"
      >
        <Wifi className="w-4 h-4 text-[#C8FF35]" />
        <span>Connection restored &mdash; Live sync active</span>
      </div>
    );
  }

  if (hideBottomBanner) {
    return null;
  }

  return (
    <div
      id="pwa-offline-indicator"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md flex items-center gap-3 px-4 py-3 rounded-xl bg-[#171A1A] border border-amber-500/40 text-white text-xs shadow-2xl shadow-black/90"
    >
      <div className="w-8 h-8 rounded-lg bg-[#202424] border border-[#292E2C] flex items-center justify-center shrink-0">
        <WifiOff className="w-4 h-4 text-amber-400" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-amber-400 flex items-center gap-1.5">
          <span>Offline Mode</span>
          <span className="text-[10px] font-normal text-[#A1A8A5]">&middot; Cached Content</span>
        </div>
        <div className="text-[11px] text-[#A1A8A5] truncate">
          Viewing saved portfolio. Submitting inquiries requires an internet connection.
        </div>
      </div>
    </div>
  );
};
