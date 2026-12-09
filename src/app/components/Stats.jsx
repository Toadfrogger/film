
import { Film, Bookmark, Layers } from "lucide-react";

export default function Stats({ movies }) {

  const stats = [
    {
      label: "Films watched",
      value: movies.filter(
        movie => movie.status === "watched"
      ).length,
      icon: Film,
    },
    {
      label: "Watchlist",
      value: movies.filter(
        movie => movie.status === "watchlist"
      ).length,
      icon: Bookmark,
    },
    {
      label: "Total films",
      value: movies.length,
      icon: Layers,
    },
  ];

  return (
    <section className="grid grid-cols-3 gap-3 md:gap-5">

      {stats.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="rounded-xl border border-outline
                     bg-white p-4 md:p-6"
        >
          <Icon size={21} className="text-primary" />

          <h3 className="mt-3 text-3xl font-bold
                         text-primary md:text-4xl">
            {String(value).padStart(2, "0")}
          </h3>

          <p className="mt-1 text-xs text-muted md:text-sm">
            {label}
          </p>
        </div>
      ))}

    </section>
  );
}
