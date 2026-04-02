'use client';

import { useMemo } from 'react';
import { useUserGeo } from '@/lib/hooks/useUserGeo';
import { getCurrencyForCountry, formatPrice } from '@/lib/utils/countries';
import { getLocalPrice } from '@/lib/utils/pricing';

interface DynamicPriceProps {
  usdCents: number;
  period?: string; // e.g., "/month"
  className?: string;
}

export function DynamicPrice({ usdCents, period = '/month', className }: DynamicPriceProps) {
  const { country } = useUserGeo();
  
  const display = useMemo(() => {
    // If loading, default to NG briefly to prevent hydration mismatch since default is NG
    const currency = getCurrencyForCountry(country);
    const localAmount = getLocalPrice(usdCents / 100, currency.code);
    return formatPrice(localAmount, country);
  }, [usdCents, country]);

  if (usdCents === 0) return <span className={className}>Free</span>;
  
  return (
    <span className={className}>
      {display}<span className="text-sm opacity-60 ml-1">{period}</span>
    </span>
  );
}
