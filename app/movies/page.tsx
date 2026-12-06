/*
 * Name: Group 6 (Sophia, Christian, Hajira)
 * Date: 2026-12-05
 * Description: Displays movies for authenticated users and checks their
 * role to determine whether they can manage movies.
 */

import { connection } from "next/server";
import { redirect } from "next/navigation";
import MovieManager from "@/components/MovieManager";
import { createClient } from "@/lib/supabase/server";
import { Movie } from "@/types/movie";

export default async function MoviesPage() {
  await connection();

  const supabase = await createClient();

  // Check that the user is logged in
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Retrieve the user's role
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const isAdmin = profile?.role === "admin";

  // Retrieve movies
  const { data, error } = await supabase
    .from("movies")
    .select("id, title, actors, release_year")
    .order("title");

  if (error) {
    throw new Error(`Could not load movies: ${error.message}`);
  }

  return (
    <MovieManager
      movies={(data ?? []) as Movie[]}
      isAdmin={isAdmin}
    />
  );
}