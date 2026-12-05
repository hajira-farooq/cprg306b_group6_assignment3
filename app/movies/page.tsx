
/*
 * Name: Group 6 (Sophia, Christian, Hajira)
 * Date: 2026-12-05
 * Description: Displays the /movies page. Uses the authenticated Supabase server client to retrieve movies for logged-in users.
 */

import { connection } from "next/server";
import { redirect } from "next/navigation";
import MovieManager from "@/components/MovieManager";
import { createClient } from "@/lib/supabase/server";
import { Movie } from "@/types/movie";

export default async function MoviesPage() {
  await connection();

  // Create a Supabase client using the user's login cookies
  const supabase = await createClient();

  // Check that the user is logged in
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Retrieve movies using the authenticated session
  const { data, error } = await supabase
    .from("movies")
    .select("id, title, actors, release_year")
    .order("title");

  if (error) {
    throw new Error(`Could not load movies: ${error.message}`);
  }

  return <MovieManager movies={(data ?? []) as Movie[]} />;
}
