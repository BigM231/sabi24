import { adminSupabase } from '@/lib/supabase/admin';

export async function POST(req: Request) {
  try {
    const errorData = await req.json();
    
    // Log as a special analytics event
    await adminSupabase.from('analytics_events').insert({
      event_name: 'client_error',
      event_data: errorData,
    });

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: 'Failed to log error' }, { status: 500 });
  }
}
