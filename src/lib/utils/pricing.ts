/**
 * /src/lib/utils/pricing.ts
 * 
 * Localized pricing logic based on USD base prices and approximate exchange rates.
 */

export const BASE_PRICES_USD = {
  free: 0,
  growth: 5,     // $5/month
  business: 15,  // $15/month
};

export const USD_RATES: Record<string, number> = {
  NGN: 1600, KES: 130, ZAR: 18, GHS: 16, TZS: 2600,
  UGX: 3700, RWF: 1300, ETB: 57, XAF: 600, XOF: 600,
  BWP: 14, ZMW: 28, CDF: 2800, MWK: 1700, MZN: 64,
  EGP: 50, ZWL: 25, USD: 1, GBP: 0.8,
};

/**
 * Converts a USD amount to the local currency based on the provided currency code.
 * Rounds to "clean" numbers for a better user experience.
 */
export function getLocalPrice(usdAmount: number, currencyCode: string): number {
  if (usdAmount === 0) return 0;
  
  const rate = USD_RATES[currencyCode] || 1;
  const local = usdAmount * rate;
  
  // Round to clean numbers
  if (rate > 500) return Math.round(local / 100) * 100; // Large (NGN, TZS)
  if (rate > 50) return Math.round(local / 10) * 10;   // Medium (KES, ETB)
  return Math.round(local);                           // Small (ZAR, GHS, USD)
}

/**
 * Returns the localized pricing tiers for the pricing page.
 */
export const PRICING_TIERS = {
  free: {
    id: 'free',
    name: 'Free',
    priceUsdCents: 0,
    features: [
      '5 AI-generated posts per month',
      '1 platform',
      'Basic sales tracking',
      'Basic reports',
    ],
  },
  growth: {
    id: 'growth',
    name: 'Growth',
    priceUsdCents: 500,
    features: [
      'Unlimited AI posts',
      'All 6 platforms',
      'Unlimited sales tracking',
      'Full reports & AI insights',
      'Engagement coaching',
      'All languages supported',
    ],
  },
  business: {
    id: 'business',
    name: 'Business',
    priceUsdCents: 1500,
    features: [
      'Everything in Growth',
      'Advanced analytics',
      'Team accounts (up to 5)',
      'Priority support',
      'Custom templates',
      'API access',
    ],
  },
};
