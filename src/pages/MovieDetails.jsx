import React from "react";
import { Link, useParams } from "react-router";
import { useMovieStore } from "../Store/movieStore";

const MovieDetails = () => {
  const { id } = useParams();
  const movies = useMovieStore((state) => state.movies);
  const favorites = useMovieStore((state) => state.favorites);
  const toggleFavorite = useMovieStore((state) => state.toggleFavorite);

  const movie = movies.find((item) => String(item.id) === String(id));

  if (!movie) {
    return (
      <main className="min-h-[65vh] flex flex-col items-center justify-center text-center px-6 py-16 bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
        <h1 className="text-2xl font-bold">Movie not found</h1>
        <Link
          to="/"
          className="mt-5 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition"
        >
          Back to Home
        </Link>
      </main>
    );
  }

  const saved = favorites.some((item) => item.id === movie.id);

  return (
    <main className="min-h-screen px-6 py-8 bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <div className="max-w-5xl mx-auto space-y-8">
        <Link
          to="/"
          className="inline-block text-sm text-red-600 dark:text-red-400 hover:underline"
        >
          ← Back to Movies
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full rounded-xl shadow-md object-cover"
          />

          <div className="md:col-span-2 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-3xl font-extrabold">{movie.title}</h1>
              <span className="px-3 py-1 rounded-full text-sm font-semibold bg-amber-500/15 text-amber-500">
                ★ {movie.rating}
              </span>
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              {movie.year} • {movie.genre}
            </p>

            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              {movie.description}
            </p>

            <button
              type="button"
              onClick={() => toggleFavorite(movie)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                saved
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              {saved ? "Remove from Favorites" : "Add to Favorites"}
            </button>
          </div>
        </div>

        {movie.trailerUrl && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Trailer</h2>
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800">
              <iframe
                src={movie.trailerUrl}
                title={`${movie.title} Trailer`}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default MovieDetails;