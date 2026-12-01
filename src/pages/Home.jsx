import React from "react";
import { useMovieStore } from "../Store/movieStore";
import MovieCard from "../components/sections/MovieCard";

const genres = ["All", "Action", "Sci-Fi", "Drama"];

const Home = () => {
  const movies = useMovieStore((state) => state.movies);
  const searchQuery = useMovieStore((state) => state.searchQuery);
  const selectedGenre = useMovieStore((state) => state.selectedGenre);
  const setSearchQuery = useMovieStore((state) => state.setSearchQuery);
  const setSelectedGenre = useMovieStore((state) => state.setSelectedGenre);

  const filteredMovies = movies.filter((movie) => {
    const matchesGenre =
      selectedGenre === "All" || movie.genre === selectedGenre;
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    return matchesGenre && matchesSearch;
  });

  return (
    <main className="min-h-screen px-6 py-8 bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-2xl font-bold">Movies</h1>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for a movie..."
            className="w-full md:w-72 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer ${
                  active
                    ? "bg-red-600 text-white"
                    : "bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700"
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>

        {filteredMovies.length === 0 ? (
          <p className="text-center py-12 text-gray-500 dark:text-gray-400">
            No movies found matching your search or filter.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Home;