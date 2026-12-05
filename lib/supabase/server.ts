/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-04
 * Description: Creates a Supabase server client for secure authentication. Its inputs are the user's stored 
 cookies and Supabase environment variables. It processes the cookies to identify the current user and maintain their session. 
 Its output is a Supabase client used by server-side application code.
 */

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // cookies can't be writable in server components
          }
        },
      },
    }
  );
}
