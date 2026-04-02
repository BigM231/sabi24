"use client";
import { useState, useEffect } from "react";
import { WifiOff, Loader2 } from "lucide-react";
import { useTraderStore } from "@/stores/trader";

export default function SyncIndicator() {
  const { pendingCount, isSyncing } = useTraderStore();
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Moved to microtask to avoid synchronous setState in effect body
    Promise.resolve().then(() => {
      setIsOnline(navigator.onLine);
    });
    
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (pendingCount === 0 && isOnline) return null;

  return (
    <div className="flex items-center gap-1.5 text-xs font-semibold bg-bg-secondary px-2 py-1 rounded-full border border-border-primary">
      {!isOnline && (
        <span className="flex items-center gap-1 text-warning">
          <WifiOff size={14} /> <span className="hidden sm:inline">Offline</span>
        </span>
      )}
      {pendingCount > 0 && (
        <span className="flex items-center gap-1.5 text-text-muted">
          {isSyncing ? (
             <Loader2 size={12} className="animate-spin text-sabi-green" />
          ) : (
             <div className="w-1.5 h-1.5 rounded-full bg-warning animate-pulse"></div>
          )}
          {isSyncing ? 'Syncing...' : `${pendingCount} to sync`}
        </span>
      )}
    </div>
  );
}
