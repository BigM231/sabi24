import { adminSupabase } from '@/lib/supabase/admin';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

async function checkAdmin() {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => cookieStore.getAll() } }
  );
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { data: role } = await supabase.from('user_roles').select('role').eq('user_id', user.id).eq('role', 'admin').single();
  return !!role;
}

export async function GET() {
  if (!(await checkAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    // 1. Total Stats
    const { count: totalPosts } = await adminSupabase.from('posts').select('*', { count: 'exact', head: true });
    const { data: avgRatingData } = await adminSupabase.from('posts').select('user_rating').not('user_rating', 'is', null);
    const avgRating = avgRatingData?.length ? (avgRatingData.reduce((acc, curr) => acc + (curr.user_rating || 0), 0) / avgRatingData.length).toFixed(1) : 0;

    // 2. Language Breakdown (RPC optional, fallback used)
    // If RPC fails (likely not created), fallback to standard query
    const { data: langRaw } = await adminSupabase.from('posts').select('language');
    const langCounts: Record<string, number> = {};
    langRaw?.forEach(p => langCounts[p.language || 'en'] = (langCounts[p.language || 'en'] || 0) + 1);

    // 3. Platform Breakdown
    const { data: platformRaw } = await adminSupabase.from('posts').select('platform');
    const platformCounts: Record<string, number> = {};
    platformRaw?.forEach(p => platformCounts[p.platform || 'whatsapp'] = (platformCounts[p.platform || 'whatsapp'] || 0) + 1);

    // 4. Daily Trend (30 days)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const { data: trendRaw } = await adminSupabase
      .from('posts')
      .select('created_at')
      .gte('created_at', thirtyDaysAgo)
      .order('created_at', { ascending: true });

    const trendMap: Record<string, number> = {};
    trendRaw?.forEach(p => {
      const date = new Date(p.created_at).toLocaleDateString();
      trendMap[date] = (trendMap[date] || 0) + 1;
    });
    const trend = Object.entries(trendMap).map(([date, count]) => ({ date, count }));

    return NextResponse.json({
      totalPosts,
      avgRating,
      languages: Object.entries(langCounts).map(([name, value]) => ({ name, value })),
      platforms: Object.entries(platformCounts).map(([name, value]) => ({ name, value })),
      trend
    });
  } catch {
    console.error('AI stats error');
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
