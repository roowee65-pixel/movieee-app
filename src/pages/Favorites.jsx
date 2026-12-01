import React from "react";
import { Link } from "react-router";
import { useMovieStore } from "../Store/movieStore";
import MovieCard from "../components/sections/MovieCard";

const Favorites = () => {
  const favorites = useMovieStore((state) => state.favorites);

  return (
    <main className="min-h-screen px-6 py-8 bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Favorites</h1>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {favorites.length} saved
          </span>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-16 space-y-4">
            <p className="text-gray-500 dark:text-gray-400">
              Your favorites list is currently empty.
            </p>
            <Link
              to="/"
              className="inline-block px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition"
            >
              Browse Movies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {favorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Favorites;