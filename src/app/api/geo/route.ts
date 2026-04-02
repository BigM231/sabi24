import { NextResponse } from 'next/server';
import { getUserCountry, getUserCity, getUserRegion } from '@/lib/utils/geo';

export async function GET() {
  const country = await getUserCountry();
  const city = await getUserCity();
  const region = await getUserRegion();

  return NextResponse.json({
    country,
    city,
    region,
  });
}
