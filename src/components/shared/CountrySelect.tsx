'use client';

import { COUNTRIES } from '@/lib/utils/countries';
import { useState, useRef, useEffect } from 'react';

interface CountrySelectProps {
  value: string;
  onChange: (countryCode: string) => void;
  className?: string;
}

export function CountrySelect({ value, onChange, className }: CountrySelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  const selected = COUNTRIES.find(c => c.code === value);
  const filtered = COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className={`relative ${className || ''}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-12 px-4 rounded-xl border border-border-primary bg-bg-secondary
          text-left flex items-center gap-3 text-text-primary
          hover:border-border-secondary transition-all"
      >
        <span className="text-xl">{selected?.flag || '🌍'}</span>
        <span className="flex-1 truncate font-medium">{selected?.name || 'Select country'}</span>
        <span className="text-xs text-text-muted font-bold tracking-tight">{selected?.currency.symbol}</span>
        <svg className={`w-4 h-4 text-text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 rounded-2xl border border-border-primary
          bg-bg-card shadow-xl max-h-64 overflow-hidden animate-in fade-in zoom-in duration-150">
          {/* Search */}
          <div className="p-3 border-b border-border-primary bg-bg-secondary/50">
            <input
              type="text"
              placeholder="Search country..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border-primary
                bg-bg-primary text-sm text-text-primary
                placeholder:text-text-muted focus:outline-none focus:border-sabi-green focus:ring-1 focus:ring-sabi-green/50"
              autoFocus
            />
          </div>
          {/* Country list */}
          <div className="overflow-y-auto max-h-48 custom-scrollbar">
            {filtered.length > 0 ? (
              filtered.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => {
                    onChange(country.code);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className={`w-full px-4 py-3 flex items-center gap-3 text-left text-sm
                    hover:bg-bg-secondary transition-colors
                    ${value === country.code ? 'bg-sabi-green/10 text-sabi-green font-bold' : 'text-text-primary'}`}
                >
                  <span className="text-lg">{country.flag}</span>
                  <span className="flex-1">{country.name}</span>
                  <span className="text-xs text-text-muted tabular-nums">{country.currency.symbol} {country.currency.code}</span>
                </button>
              ))
            ) : (
              <div className="px-4 py-6 text-center text-text-muted text-sm">
                No countries found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
