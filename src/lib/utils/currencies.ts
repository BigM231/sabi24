export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
  locale: string;
  position: 'before' | 'after'; // symbol position
}

export const CURRENCY_MAP: Record<string, CurrencyConfig> = {
  // West Africa
  NG: { code: 'NGN', symbol: '₦', name: 'Nigerian Naira', locale: 'en-NG', position: 'before' },
  GH: { code: 'GHS', symbol: 'GH₵', name: 'Ghanaian Cedi', locale: 'en-GH', position: 'before' },
  
  // East Africa
  KE: { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling', locale: 'en-KE', position: 'before' },
  TZ: { code: 'TZS', symbol: 'TSh', name: 'Tanzanian Shilling', locale: 'en-TZ', position: 'before' },
  UG: { code: 'UGX', symbol: 'USh', name: 'Ugandan Shilling', locale: 'en-UG', position: 'before' },
  RW: { code: 'RWF', symbol: 'FRw', name: 'Rwandan Franc', locale: 'en-RW', position: 'before' },
  ET: { code: 'ETB', symbol: 'ETB', name: 'Ethiopian Birr', locale: 'en-ET', position: 'before' },
  
  // Southern Africa
  ZA: { code: 'ZAR', symbol: 'R', name: 'South African Rand', locale: 'en-ZA', position: 'before' },
  BW: { code: 'BWP', symbol: 'P', name: 'Botswana Pula', locale: 'en-BW', position: 'before' },
  ZM: { code: 'ZMW', symbol: 'ZK', name: 'Zambian Kwacha', locale: 'en-ZM', position: 'before' },
  ZW: { code: 'ZWL', symbol: 'ZWL$', name: 'Zimbabwean Dollar', locale: 'en-ZW', position: 'before' },
  
  // Central/Other Africa
  CM: { code: 'XAF', symbol: 'FCFA', name: 'CFA Franc', locale: 'fr-CM', position: 'after' },
  SN: { code: 'XOF', symbol: 'CFA', name: 'CFA Franc', locale: 'fr-SN', position: 'after' },
  CD: { code: 'CDF', symbol: 'FC', name: 'Congolese Franc', locale: 'fr-CD', position: 'before' },
  
  // Fallback for non-African countries
  US: { code: 'USD', symbol: '$', name: 'US Dollar', locale: 'en-US', position: 'before' },
  GB: { code: 'GBP', symbol: '£', name: 'British Pound', locale: 'en-GB', position: 'before' },
};

export const DEFAULT_CURRENCY = CURRENCY_MAP['NG']; // Default to Nigeria

export function getCurrencyForCountry(countryCode: string): CurrencyConfig {
  return CURRENCY_MAP[countryCode] || DEFAULT_CURRENCY;
}
