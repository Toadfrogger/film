
import MovieCard from "./MovieCard";
import { Film } from "lucide-react";

export default function MovieGrid({
  movies,
  onUpdate,
  onDelete,
}) {

  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center
                      justify-center rounded-xl
                      border border-dashed border-outline
                      py-20 text-muted">

        <Film size={40} />

        <h3 className="mt-4 font-bold">
          No movies found
        </h3>

        <p className="mt-1 text-sm">
          Your next favourite film awaits.
        </p>

      </div>
    );
  }

  return (
    <section className="grid grid-cols-2 gap-4
                        sm:grid-cols-3 lg:grid-cols-4
                        xl:grid-cols-5">

      {movies.map(movie => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}

    </section>
  );
}
