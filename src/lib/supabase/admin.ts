import { createClient } from '@supabase/supabase-js';

// ADMIN CLIENT: Bypasses RLS. 
// ONLY use in server-side API routes or Server Components.
// NEVER expose this to the client-side.
export const adminSupabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);
