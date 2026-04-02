/**
 * /src/lib/utils/countries.ts
 * 
 * Country and Currency configuration for the Sabi24 app.
 * This determines the localization (currency, format, etc.) for the entire app.
 */

export interface CountryConfig {
  code: string;        // ISO 3166-1 alpha-2
  name: string;
  flag: string;        // Emoji flag
  currency: {
    code: string;      // ISO 4217
    symbol: string;
    name: string;
    position: 'before' | 'after';
  };
  languages: string[]; // Suggested languages for this country
}

export const COUNTRIES: CountryConfig[] = [
  // West Africa
  {
    code: 'NG',
    name: 'Nigeria',
    flag: '🇳🇬',
    currency: { code: 'NGN', symbol: '₦', name: 'Nigerian Naira', position: 'before' },
    languages: ['en', 'yo', 'ha', 'ig', 'pcm'],
  },
  {
    code: 'GH',
    name: 'Ghana',
    flag: '🇬🇭',
    currency: { code: 'GHS', symbol: 'GH₵', name: 'Ghanaian Cedi', position: 'before' },
    languages: ['en'],
  },
  {
    code: 'SN',
    name: 'Senegal',
    flag: '🇸🇳',
    currency: { code: 'XOF', symbol: 'CFA', name: 'CFA Franc', position: 'after' },
    languages: ['en'],
  },
  {
    code: 'CI',
    name: "Côte d'Ivoire",
    flag: '🇨🇮',
    currency: { code: 'XOF', symbol: 'CFA', name: 'CFA Franc', position: 'after' },
    languages: ['en'],
  },
  {
    code: 'CM',
    name: 'Cameroon',
    flag: '🇨🇲',
    currency: { code: 'XAF', symbol: 'FCFA', name: 'CFA Franc', position: 'after' },
    languages: ['en'],
  },

  // East Africa
  {
    code: 'KE',
    name: 'Kenya',
    flag: '🇰🇪',
    currency: { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling', position: 'before' },
    languages: ['en', 'sw'],
  },
  {
    code: 'TZ',
    name: 'Tanzania',
    flag: '🇹🇿',
    currency: { code: 'TZS', symbol: 'TSh', name: 'Tanzanian Shilling', position: 'before' },
    languages: ['en', 'sw'],
  },
  {
    code: 'UG',
    name: 'Uganda',
    flag: '🇺🇬',
    currency: { code: 'UGX', symbol: 'USh', name: 'Ugandan Shilling', position: 'before' },
    languages: ['en', 'sw'],
  },
  {
    code: 'RW',
    name: 'Rwanda',
    flag: '🇷🇼',
    currency: { code: 'RWF', symbol: 'FRw', name: 'Rwandan Franc', position: 'before' },
    languages: ['en'],
  },
  {
    code: 'ET',
    name: 'Ethiopia',
    flag: '🇪🇹',
    currency: { code: 'ETB', symbol: 'ETB', name: 'Ethiopian Birr', position: 'before' },
    languages: ['en'],
  },

  // Southern Africa
  {
    code: 'ZA',
    name: 'South Africa',
    flag: '🇿🇦',
    currency: { code: 'ZAR', symbol: 'R', name: 'South African Rand', position: 'before' },
    languages: ['en', 'zu'],
  },
  {
    code: 'ZM',
    name: 'Zambia',
    flag: '🇿🇲',
    currency: { code: 'ZMW', symbol: 'ZK', name: 'Zambian Kwacha', position: 'before' },
    languages: ['en'],
  },
  {
    code: 'ZW',
    name: 'Zimbabwe',
    flag: '🇿🇼',
    currency: { code: 'ZWL', symbol: 'ZWL$', name: 'Zimbabwean Dollar', position: 'before' },
    languages: ['en'],
  },
  {
    code: 'BW',
    name: 'Botswana',
    flag: '🇧🇼',
    currency: { code: 'BWP', symbol: 'P', name: 'Botswana Pula', position: 'before' },
    languages: ['en'],
  },
  {
    code: 'MW',
    name: 'Malawi',
    flag: '🇲🇼',
    currency: { code: 'MWK', symbol: 'MK', name: 'Malawian Kwacha', position: 'before' },
    languages: ['en'],
  },
  {
    code: 'MZ',
    name: 'Mozambique',
    flag: '🇲🇿',
    currency: { code: 'MZN', symbol: 'MT', name: 'Mozambican Metical', position: 'before' },
    languages: ['en'],
  },

  // North Africa
  {
    code: 'EG',
    name: 'Egypt',
    flag: '🇪🇬',
    currency: { code: 'EGP', symbol: 'E£', name: 'Egyptian Pound', position: 'before' },
    languages: ['en'],
  },

  // Other
  {
    code: 'CD',
    name: 'DR Congo',
    flag: '🇨🇩',
    currency: { code: 'CDF', symbol: 'FC', name: 'Congolese Franc', position: 'before' },
    languages: ['en'],
  },

  // Non-African (for diaspora users)
  {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    currency: { code: 'USD', symbol: '$', name: 'US Dollar', position: 'before' },
    languages: ['en'],
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    currency: { code: 'GBP', symbol: '£', name: 'British Pound', position: 'before' },
    languages: ['en'],
  },
];

export function getCountryByCode(code: string): CountryConfig | undefined {
  return COUNTRIES.find(c => c.code === code);
}

export function getCurrencyForCountry(countryCode: string) {
  const country = getCountryByCode(countryCode);
  return country?.currency || COUNTRIES[0].currency; // Default to Nigeria
}

export function formatPrice(amount: number | string, countryCode: string): string {
  const currency = getCurrencyForCountry(countryCode);
  const numericAmount = typeof amount === 'string' ? parseFloat(amount) || 0 : amount;
  const formatted = numericAmount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  
  if (currency.position === 'before') {
    return `${currency.symbol}${formatted}`;
  }
  return `${formatted} ${currency.symbol}`;
}
