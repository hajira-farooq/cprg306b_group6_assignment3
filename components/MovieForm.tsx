/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-02
 * Description: Form component used to add a new movie or edit an existing one
 * in the IMR movies portal. Inputs are an optional movie (edit mode), a submit
 * callback and a cancel callback, plus the title, actors and release year the
 * user types in. On submit it trims the title, splits the comma-separated
 * actors into an array, converts the year to a number and checks that the
 * title and actors are not blank. The output is a styled form that passes a
 * MovieInput object to the submit callback, or shows an error message.
 * Saving to the database is handled by the parent, not this component.
 */

"use client";
import { FormEvent, useState } from "react";
import { Movie, MovieInput } from "@/types/movie";

type MovieFormProps = {
  movie?: Movie; // present = edit mode, absent = add mode
  onSubmit: (values: MovieInput) => void;
  onCancel: () => void;
};

export default function MovieForm({
  movie,
  onSubmit,
  onCancel,
}: MovieFormProps) {
  // Form field state, pre-filled when editing
  const [title, setTitle] = useState(movie?.title ?? "");
  const [actors, setActors] = useState(movie?.actors.join(", ") ?? "");
  const [year, setYear] = useState(movie ? String(movie.release_year) : "");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const cleanTitle = title.trim();
    const actorList = actors
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean);
    const releaseYear = Number(year);

    // Basic checks (Person 3 can extend these)
    if (!cleanTitle) {
      setError("Title cannot be blank.");
      return;
    }
    if (actorList.length === 0) {
      setError("Enter at least one actor.");
      return;
    }
    if (!Number.isInteger(releaseYear)) {
      setError("Release year must be a whole number.");
      return;
    }

    setError("");
    onSubmit({
      title: cleanTitle,
      actors: actorList,
      release_year: releaseYear,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold">
        {movie ? "Edit Movie" : "Add Movie"}
      </h2>

      <label className="block">
        <span className="text-sm font-medium">Title</span>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          autoFocus
          className="mt-1 w-full rounded border p-2"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium">Actors (comma separated)</span>
        <input
          value={actors}
          onChange={(e) => setActors(e.target.value)}
          required
          placeholder="Keanu Reeves, Carrie-Anne Moss"
          className="mt-1 w-full rounded border p-2"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium">Release year</span>
        <input
          type="number"
          step={1}
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
          min={1888}
          max={new Date().getFullYear() + 5}
          className="mt-1 w-full rounded border p-2"
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded border px-4 py-2"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded bg-amber-500 px-4 py-2 font-medium"
        >
          {movie ? "Save changes" : "Add movie"}
        </button>
      </div>
    </form>
  );
}
