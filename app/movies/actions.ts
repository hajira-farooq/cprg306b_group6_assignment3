
/*
 * Name: Group 6 (Sophia, Christian, Hajira)
 * Date: 2026-12-03
 * Description: Server actions used to add, edit, and delete movies in the Supabase
 * movies table. Each action sends the appropriate request to Supabase to insert, update,  * or delete a movie. If an error occurs, it throws an error. After a successful change, it refreshes the /movies page so the latest movie data is displayed.
 */
"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { MovieInput } from "@/types/movie";

// Check that the current user is logged in and has administrator permissions
async function requireAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("You must be logged in to perform this action.");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profileError || profile?.role !== "admin") {
    throw new Error("Only administrators can manage movies.");
  }

  return supabase;
}

// Validate movie information before adding or updating a movie
function validateMovie(values: MovieInput) {
  if (!values.title || !values.title.trim()) {
    throw new Error("Movie title is required.");
  }

  if (
    !Number.isInteger(values.release_year) ||
    values.release_year < 1888 ||
    values.release_year > new Date().getFullYear() + 5
  ) {
    throw new Error("Please enter a valid release year.");
  }

  if (!Array.isArray(values.actors) || values.actors.length === 0) {
    throw new Error("At least one actor is required.");
  }

  const actors = values.actors.map((actor) => actor.trim()).filter(Boolean);

  if (actors.length === 0) {
    throw new Error("At least one valid actor is required.");
  }

  return {
    title: values.title.trim(),
    actors,
    release_year: values.release_year,
  };
}

// Add a new movie row
export async function addMovie(values: MovieInput) {
  const supabase = await requireAdmin();
  const movie = validateMovie(values);

  const { error } = await supabase.from("movies").insert(movie);
  if (error) throw new Error(`Could not add movie: ${error.message}`);
  revalidatePath("/movies");
}

// Update an existing movie row by id
export async function editMovie(id: number, values: MovieInput) {
  const supabase = await requireAdmin();

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid movie ID.");
  }

  const movie = validateMovie(values);

  const { error } = await supabase.from("movies").update(movie).eq("id", id);
  if (error) throw new Error(`Could not edit movie: ${error.message}`);
  revalidatePath("/movies");
}

// Delete a movie row by id
export async function deleteMovie(id: number) {
  const supabase = await requireAdmin();

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid movie ID.");
  }

  const { error } = await supabase.from("movies").delete().eq("id", id);
  if (error) throw new Error(`Could not delete movie: ${error.message}`);
  revalidatePath("/movies");
}
