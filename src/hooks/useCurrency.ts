'use client';

import { useEffect, useState } from 'react';
import { getCurrencyForCountry, formatPrice } from '@/lib/utils/countries';
import { createClient } from '@/lib/supabase/client';

export function useCurrency() {
  const [countryCode, setCountryCode] = useState('NG'); // Default Nigeria
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function loadCountry() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          setLoading(false);
          return;
        }

        const { data: profile } = await supabase
          .from('profiles')
          .select('country')
          .eq('id', session.user.id)
          .single();

        if (profile?.country) {
          setCountryCode(profile.country);
        }
      } catch (err) {
        console.error('Error loading country:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCountry();
  }, [supabase]);

  const currency = getCurrencyForCountry(countryCode);

  return {
    countryCode,
    currency,
    loading,
    format: (amount: number | string) => formatPrice(amount, countryCode),
    formatCompact: (amount: number) => {
      const formatted = new Intl.NumberFormat('en-US', {
        notation: 'compact',
        compactDisplay: 'short',
        maximumFractionDigits: 1
      }).format(amount);
      return `${currency.symbol}${formatted}`;
    },
    symbol: currency.symbol,
  };
}
