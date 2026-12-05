/*
 * Name: Group 6 (Sophia, Christian, Hajira)
 * Date: 2026-12-03
 * Description: Displays the /movies page. Gets all movies from the Supabase database,
 * sorts them by title, and passes them to the MovieManager component.
 * If something goes wrong, it throws an error instead of showing an
 * empty list. The output is a movies page where users can add, edit, and delete movies.
 */
import { connection } from "next/server";
import MovieManager from "@/components/MovieManager";
import { supabase } from "@/lib/supabase";
import { Movie } from "@/types/movie";

export default async function MoviesPage() {
  await connection(); // render per request so the list is always fresh

  const { data, error } = await supabase
    .from("movies")
    .select("id, title, actors, release_year")
    .order("title");

  if (error) throw new Error(`Could not load movies: ${error.message}`);

  return <MovieManager movies={(data ?? []) as Movie[]} />;
}