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

  const { data: role } = await supabase
    .from('user_roles')
    .select('role')
    .eq('user_id', user.id)
    .eq('role', 'admin')
    .single();

  return !!role;
}

export async function GET() {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    // 1. Total Users
    const { count: totalUsers } = await adminSupabase
      .from('profiles')
      .select('*', { count: 'exact', head: true });

    // 2. Today's Signups
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const { count: todaySignups } = await adminSupabase
      .from('profiles')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', today.toISOString());

    // 3. AI Queries Today
    const { count: aiQueriesToday } = await adminSupabase
      .from('posts')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', today.toISOString());

    // 4. Active Now (Last 5 minutes)
    const fiveMinsAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    const { data: recentEvents } = await adminSupabase
      .from('analytics_events')
      .select('user_id')
      .gte('created_at', fiveMinsAgo);
    
    const activeNow = new Set(recentEvents?.map(e => e.user_id).filter(Boolean)).size;

    // 5. User Growth (Last 30 days)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const { data: growthData } = await adminSupabase
      .from('profiles')
      .select('created_at')
      .gte('created_at', thirtyDaysAgo)
      .order('created_at', { ascending: true });

    // 6. Live Sessions (Detailed recent activity)
    const { data: liveSessionsRaw } = await adminSupabase
      .from('analytics_events')
      .select('user_id, event_data, created_at, profiles(full_name, business_name)')
      .eq('event_name', 'page_view')
      .gte('created_at', fiveMinsAgo)
      .order('created_at', { ascending: false });

    return NextResponse.json({
      stats: {
        totalUsers,
        todaySignups,
        aiQueriesToday,
        activeNow
      },
      growthData,
      liveSessions: liveSessionsRaw
    });
  } catch (err) {
    console.error('Admin stats error:', err);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
