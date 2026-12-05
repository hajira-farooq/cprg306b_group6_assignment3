/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-02
 * Description: Card component that displays one movie in the IMR movies list.
 * Inputs are a movie object (id, title, actors, release year) and two
 * callbacks, onEdit and onDelete. It formats the actors array into a
 * comma-separated string and attaches the callbacks to the action buttons.
 * The output is a styled list item showing the title, actors and release year
 * with Edit and Delete buttons. The parent component decides what happens when
 * each button is clicked.
 */

import { Movie } from "@/types/movie";

type MovieCardProps = {
  movie: Movie;
  onEdit: () => void;
  onDelete: () => void;
};

export default function MovieCard({ movie, onEdit, onDelete }: MovieCardProps) {
  return (
    <li className="flex items-start justify-between rounded-lg border bg-white p-4 shadow-sm">
      {/* Movie details */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900">{movie.title}</h3>
        <p className="text-sm text-slate-600">
          Actors:{" "}
          {movie.actors.length > 0 ? movie.actors.join(", ") : "Not listed"}
        </p>
        <p className="text-sm text-slate-600">Released: {movie.release_year}</p>
      </div>

      {/* Action buttons: handlers come from the parent */}
      <div className="flex gap-2 shrink-0">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${movie.title}`}
          className="rounded bg-blue-600 px-3 py-1 text-sm text-white"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${movie.title}`}
          className="rounded bg-red-600 px-3 py-1 text-sm text-white"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
