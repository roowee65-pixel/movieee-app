import React from "react";
import { Link } from "react-router";
import { useMovieStore } from "../../Store/movieStore";

const MovieCard = ({ movie }) => {
  const favorites = useMovieStore((state) => state.favorites);
  const toggleFavorite = useMovieStore((state) => state.toggleFavorite);

  const saved = favorites.some((item) => item.id === movie.id);

  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 flex flex-col justify-between transition hover:-translate-y-1">
      <Link to={`/movies/${movie.id}`} className="block">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-72 object-cover"
        />
        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-bold text-lg truncate">{movie.title}</h2>
            <span className="text-sm font-semibold text-amber-500">
              ★ {movie.rating}
            </span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {movie.year} • {movie.genre}
          </p>
        </div>
      </Link>

      <div className="px-4 pb-4">
        <button
          type="button"
          onClick={() => toggleFavorite(movie)}
          className={`w-full py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
            saved
              ? "bg-red-600 text-white hover:bg-red-700"
              : "bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-700"
          }`}
        >
          {saved ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;