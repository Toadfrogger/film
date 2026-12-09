
"use client";

import {
  Heart,
  Star,
  Trash2,
  Film,
} from "lucide-react";

export default function MovieCard({
  movie,
  onUpdate,
  onDelete,
}) {
  return (
    <article className="group overflow-hidden rounded-xl
                        border border-outline bg-white
                        transition hover:-translate-y-1
                        hover:shadow-lg">

      {/* Movie poster */}
      <div className="relative aspect-[2/3]
                      overflow-hidden bg-lavender">

        {movie.poster_url ? (
          <img
            src={movie.poster_url}
            alt={`${movie.title} poster`}
            className="h-full w-full object-cover
                       transition duration-300
                       group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col
                          items-center justify-center
                          gap-3 text-primary">
            <Film size={40} />
            <span className="px-4 text-center font-bold">
              {movie.title}
            </span>
          </div>
        )}

        {/* Favourite button */}
        <button
          onClick={() =>
            onUpdate(movie.id, {
              is_favourite: !movie.is_favourite,
            })
          }
          aria-label="Toggle favourite"
          aria-pressed={movie.is_favourite}
          className="absolute right-3 top-3 rounded-full
                     bg-white/90 p-2 shadow-sm
                     hover:bg-white"
        >
          <Heart
            size={18}
            className={
              movie.is_favourite
                ? "fill-pink-500 text-pink-500"
                : "text-primary"
            }
          />
        </button>

      </div>

      {/* Movie information */}
      <div className="p-4">

        <h3 className="truncate font-bold text-ink">
          {movie.title}
        </h3>

        <p className="mt-1 text-xs text-muted">
          {movie.release_year} · {movie.genre}
        </p>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-1">
          <Star
            size={15}
            className="fill-amber-400 text-amber-400"
          />

          <select
            value={movie.rating ?? ""}
            aria-label={`Rating for ${movie.title}`}
            onChange={e =>
              onUpdate(movie.id, {
                rating: e.target.value
                  ? Number(e.target.value)
                  : null,
              })
            }
            className="bg-transparent text-sm
                       text-muted outline-none"
          >
            <option value="">Not rated</option>

            {Array.from({ length: 10 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}/10
              </option>
            ))}
          </select>
        </div>

        {/* Watch status */}
        <select
          value={movie.status}
          aria-label={`Watch status for ${movie.title}`}
          onChange={e =>
            onUpdate(movie.id, {
              status: e.target.value,
            })
          }
          className="mt-4 w-full rounded-lg
                     border border-outline bg-lavender
                     p-2 text-sm font-medium text-primary
                     outline-none"
        >
          <option value="watchlist">+ Watchlist</option>
          <option value="watching">Watching</option>
          <option value="watched">✓ Watched</option>
        </select>

        {/* Delete button */}
        <button
          onClick={() => onDelete(movie.id)}
          className="mt-3 flex items-center gap-1
                     text-xs text-muted hover:text-red-500"
        >
          <Trash2 size={13} />
          Remove
        </button>

      </div>

    </article>
  );
}
