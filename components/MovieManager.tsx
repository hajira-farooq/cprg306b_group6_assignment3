/*
 * Name: Group 6 (Sophia, Christian, Hajira)
 * Date: 2026-12-05
 * Description: Displays movies and allows administrators to add, edit,
 * and delete movies. Regular users can only view movies.
 */

"use client";

import { useState, useTransition } from "react";
import { Movie, MovieInput } from "@/types/movie";
import { addMovie, editMovie, deleteMovie } from "@/app/movies/actions";
import MovieCard from "./MovieCard";
import MovieForm from "./MovieForm";
import Modal from "./Modal";

type MovieManagerProps = {
  movies: Movie[];
  isAdmin: boolean;
};

export default function MovieManager({
  movies,
  isAdmin,
}: MovieManagerProps) {
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Movie | null>(null);
  const [deleting, setDeleting] = useState<Movie | null>(null);

  const [isSaving, startTransition] = useTransition();
  const [saveError, setSaveError] = useState("");

  function save(action: () => Promise<void>, close: () => void) {
    setSaveError("");

    startTransition(async () => {
      try {
        await action();
        close();
      } catch (err) {
        setSaveError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      }
    });
  }

  function handleAdd(values: MovieInput) {
    save(() => addMovie(values), () => setAdding(false));
  }

  function handleEdit(id: number, values: MovieInput) {
    save(() => editMovie(id, values), () => setEditing(null));
  }

  function handleDelete(id: number) {
    save(() => deleteMovie(id), () => setDeleting(null));
  }

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Movies</h1>

        {isAdmin && (
          <button
            onClick={() => setAdding(true)}
            className="rounded bg-amber-500 px-4 py-2 font-medium"
            type="button"
          >
            + Add Movie
          </button>
        )}
      </div>

      {saveError && (
        <p
          role="alert"
          className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700"
        >
          {saveError}
        </p>
      )}

      {isSaving && (
        <p className="mb-4 text-sm text-slate-500">Saving...</p>
      )}

      {movies.length === 0 ? (
        <p>No movies yet.</p>
      ) : (
        <ul className="grid gap-4">
          {movies.map((m) => (
            <MovieCard
              key={m.id}
              movie={m}
              isAdmin={isAdmin}
              onEdit={() => setEditing(m)}
              onDelete={() => setDeleting(m)}
            />
          ))}
        </ul>
      )}

      {isAdmin && adding && (
        <Modal>
          <MovieForm
            onSubmit={handleAdd}
            onCancel={() => setAdding(false)}
          />
        </Modal>
      )}

      {isAdmin && editing && (
        <Modal>
          <MovieForm
            movie={editing}
            onSubmit={(v) => handleEdit(editing.id, v)}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {isAdmin && deleting && (
        <Modal>
          <h2 className="text-xl font-bold">Delete movie?</h2>

          <p className="my-4">
            &quot;{deleting.title}&quot; will be permanently removed.
          </p>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDeleting(null)}
              className="rounded border px-4 py-2"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => handleDelete(deleting.id)}
              disabled={isSaving}
              className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
}