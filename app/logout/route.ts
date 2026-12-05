
/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-04
 * Description: Logs the current user out of the IMR movies portal. Its input is the logout request. 
 It processes the request by signing the user out through Supabase and clearing their authentication 
 session. Its output is a redirect to the login page.
 */

import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();

  await supabase.auth.signOut();

  return NextResponse.redirect(new URL("/login", request.url), {
    status: 303,
  });
}
