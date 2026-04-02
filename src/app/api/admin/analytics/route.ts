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
    // 1. Most Visited Pages
    const { data: pageViews } = await adminSupabase
      .from('analytics_events')
      .select('event_data')
      .eq('event_name', 'page_view')
      .gte('created_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString());

    const pageCounts: Record<string, number> = {};
    pageViews?.forEach(pv => {
      const path = pv.event_data.path || '/';
      pageCounts[path] = (pageCounts[path] || 0) + 1;
    });

    const mostVisited = Object.entries(pageCounts)
      .map(([path, count]) => ({ path, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // 2. Funnel Data
    const { count: totalSignups } = await adminSupabase.from('profiles').select('*', { count: 'exact', head: true });
    
    // Onboarding complete (let's assume business_name check for now)
    const { count: onboardingComplete } = await adminSupabase.from('profiles').select('*', { count: 'exact', head: true }).not('business_name', 'is', null);
    
    // First Sale
    const { data: saleUsers } = await adminSupabase.from('sales').select('user_id');
    const uniqueSaleUsers = new Set(saleUsers?.map(s => s.user_id)).size;

    // 7d Retention (Active this week and joined more than 7 days ago)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    const { data: activeThisWeek } = await adminSupabase.from('analytics_events').select('user_id').gte('created_at', sevenDaysAgo);
    const { data: oldUsers } = await adminSupabase.from('profiles').select('id').lt('created_at', sevenDaysAgo);
    
    const oldUsersSet = new Set(oldUsers?.map(u => u.id));
    const retainedUsers = new Set(activeThisWeek?.map(e => e.user_id).filter(id => id && oldUsersSet.has(id))).size;

    return NextResponse.json({
      mostVisited,
      funnel: {
        signups: totalSignups || 0,
        onboarding: onboardingComplete || 0,
        sales: uniqueSaleUsers || 0,
        retention: retainedUsers || 0
      }
    });
  } catch (err) {
    console.error('Analytics error:', err);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
