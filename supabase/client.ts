/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-04
 * Description: Creates a Supabase client for browser-side authentication. Its inputs are the public Supabase 
 URL and anonymous key from environment variables. It processes these values to connect the browser to Supabase.
 Its output is a client used for sign-in, sign-up, and sign-out operations.
 */

import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
