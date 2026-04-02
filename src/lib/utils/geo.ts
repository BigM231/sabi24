import { headers } from 'next/headers';

export async function getUserCountry(): Promise<string> {
  const headersList = await headers();
  // Vercel provides these headers automatically
  const country = headersList.get('x-vercel-ip-country') || 'NG'; // Default Nigeria
  return country;
}

export async function getUserCity(): Promise<string> {
  const headersList = await headers();
  return headersList.get('x-vercel-ip-city') || 'Unknown';
}

export async function getUserRegion(): Promise<string> {
  const headersList = await headers();
  return headersList.get('x-vercel-ip-country-region') || 'Unknown';
}
