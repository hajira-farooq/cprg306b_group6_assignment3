/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-04
 * Description: Connects the Next.js request lifecycle to Supabase session refreshing. Its input is an 
 incoming Next.js request. It processes the request through the Supabase session updater and returns the 
 updated response.
 */

import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
