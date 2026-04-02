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

export async function GET(req: Request) {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search');

    let query = adminSupabase
      .from('profiles')
      .select(`
        id, 
        full_name, 
        business_name, 
        currency, 
        created_at, 
        city, 
        country, 
        primary_feature
      `)
      .order('created_at', { ascending: false });

    if (search) {
      query = query.or(`full_name.ilike.%${search}%,business_name.ilike.%${search}%`);
    }

    const { data: profiles, error } = await query;

    if (error) throw error;

    // Fetch counts and last activity in parallel (more efficient than subqueries)
    const usersWithStats = await Promise.all((profiles || []).map(async (profile) => {
      const [{ count: salesCount }, { count: postsCount }, { data: lastActiveEvent }] = await Promise.all([
        adminSupabase.from('sales').select('*', { count: 'exact', head: true }).eq('user_id', profile.id),
        adminSupabase.from('posts').select('*', { count: 'exact', head: true }).eq('user_id', profile.id),
        adminSupabase.from('analytics_events').select('created_at').eq('user_id', profile.id).order('created_at', { ascending: false }).limit(1).single()
      ]);

      return {
        ...profile,
        total_sales: salesCount || 0,
        total_posts: postsCount || 0,
        last_active: lastActiveEvent?.created_at || null
      };
    }));

    return NextResponse.json(usersWithStats);
  } catch (err) {
    console.error('User fetch error:', err);
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}
