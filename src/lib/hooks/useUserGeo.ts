'use client';

import { useState, useEffect } from 'react';

interface GeoData {
  country: string;
  city: string;
  region: string;
  loading: boolean;
}

export function useUserGeo(): GeoData {
  const [geo, setGeo] = useState<GeoData>({
    country: 'NG', // Default to NG to prevent initial flash or mismatch
    city: 'Unknown',
    region: 'Unknown',
    loading: true,
  });

  useEffect(() => {
    // Only fetch once
    const fetchGeo = async () => {
      try {
        const res = await fetch('/api/geo');
        if (res.ok) {
          const data = await res.json();
          setGeo({
            country: data.country || 'NG',
            city: data.city || 'Unknown',
            region: data.region || 'Unknown',
            loading: false,
          });
        }
      } catch (err) {
        console.error('Failed to fetch geo data', err);
        setGeo(prev => ({ ...prev, loading: false }));
      }
    };
    
    fetchGeo();
  }, []);

  return geo;
}
