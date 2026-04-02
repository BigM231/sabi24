import { createClient } from '../supabase/client';

export async function trackEvent(eventName: string, data?: Record<string, unknown>) {
  try {
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    
    // Non-blocking background call
    supabase.from('analytics_events').insert({
      user_id: session?.user?.id,
      event_name: eventName,
      event_data: {
        ...data,
        path: typeof window !== 'undefined' ? window.location.pathname : undefined,
        timestamp: new Date().toISOString(),
      },
    }).then();
    
  } catch (err) {
    // Tracking should never break the app
    console.warn('Analytics tracking failed', err);
  }
}
