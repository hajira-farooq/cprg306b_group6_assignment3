/*
 * Name: Group 6 (Hajira, Sophia, Christian)
 * Date: 2026-12-05
 * Description: Creates a Supabase browser client used by client-side components to communicate with the Supabase 
 * database and authentication.
 */

import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
