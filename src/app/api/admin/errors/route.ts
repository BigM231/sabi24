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
    const { data: errors, error } = await adminSupabase
      .from('analytics_events')
      .select('event_data, created_at')
      .eq('event_name', 'client_error')
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) throw error;

    // Aggregate by page
    const pageHotspots: Record<string, number> = {};
    errors?.forEach(e => {
      const page = (e.event_data as Record<string, any>).page || 'Unknown';
      pageHotspots[page] = (pageHotspots[page] || 0) + 1;
    });

    const hotspots = Object.entries(pageHotspots)
      .map(([page, count]) => ({ page, count }))
      .sort((a, b) => b.count - a.count);

    return NextResponse.json({
      recentErrors: errors || [],
      hotspots
    });
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
