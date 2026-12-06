/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-05
 * Description: Displays movie information. Only administrators are shown
 * the Edit and Delete buttons.
 */

import { Movie } from "@/types/movie";

type MovieCardProps = {
  movie: Movie;
  isAdmin: boolean;
  onEdit: () => void;
  onDelete: () => void;
};

export default function MovieCard({
  movie,
  isAdmin,
  onEdit,
  onDelete,
}: MovieCardProps) {
  return (
    <li className="flex items-start justify-between rounded-lg border bg-white p-4 shadow-sm">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">
          {movie.title}
        </h3>

        <p className="text-sm text-slate-600">
          Actors:{" "}
          {movie.actors.length > 0
            ? movie.actors.join(", ")
            : "Not listed"}
        </p>

        <p className="text-sm text-slate-600">
          Released: {movie.release_year}
        </p>
      </div>

      {isAdmin && (
        <div className="flex shrink-0 gap-2">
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
      )}
    </li>
  );
}