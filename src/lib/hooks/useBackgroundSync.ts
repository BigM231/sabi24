import { useEffect } from 'react';
import { offlineStore } from '../offline/store';
import { createClient } from '../supabase/client';
import { useTraderStore } from '@/stores/trader';

export function useBackgroundSync() {
  const { setSyncState, refreshPendingCount } = useTraderStore();
  
  // We cannot call the hook conditionally, but useEffect resolves that.
  useEffect(() => {
    const supabase = createClient();
    refreshPendingCount();

    let syncing = false;

    const sync = async () => {
      if (syncing) return;
      
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const sales = await offlineStore.getAll('pending_sales');
      const expenses = await offlineStore.getAll('pending_expenses');
      const toSync = sales.filter(s => !s.synced).length + expenses.filter(e => !e.synced).length;
      
      if (toSync > 0) {
        syncing = true;
        setSyncState(true, toSync);
        await offlineStore.backgroundSync(supabase, user.id);
        await refreshPendingCount();
        setSyncState(false, 0);
        syncing = false;
      }
    };

    if (navigator.onLine) {
      sync();
    }

    const handleOnline = () => {
      sync();
    };

    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('online', handleOnline);
    };
  }, [setSyncState, refreshPendingCount]);
}
