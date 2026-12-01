import { create } from "zustand";
import { persist } from "zustand/middleware";
import { moviesData } from "../data/movies";

export const useMovieStore = create(
  persist(
    (set, get) => ({
      movies: moviesData,
      favorites: [],
      searchQuery: "",
      selectedGenre: "All",

      setSearchQuery: (query) => set({ searchQuery: query }),
      setSelectedGenre: (genre) => set({ selectedGenre: genre }),

      toggleFavorite: (movie) => {
        set((state) => {
          const exists = state.favorites.some((item) => item.id === movie.id);
          if (exists) {
            return {
              favorites: state.favorites.filter((item) => item.id !== movie.id),
            };
          }
          return {
            favorites: [...state.favorites, movie],
          };
        });
      },

      isFavorite: (id) => get().favorites.some((item) => item.id === id),
    }),
    {
      name: "movie-app-storage",
    }
  )
);