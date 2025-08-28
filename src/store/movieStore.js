// src/store/movieStore.js
import { create } from "zustand";

const API_URL = "https://www.omdbapi.com/";

const useMovieStore = create((set) => ({
  movies: [],
  loading: false,
  error: null,

  fetchMovies: async (query) => {
    if (!query) return;

    set({ loading: true, error: null });
    try {
      const res = await fetch(
        `${API_URL}?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${query}`
      );
      const data = await res.json();

      if (data.Response === "True") {
        set({ movies: data.Search, loading: false });
      } else {
        set({ movies: [], error: data.Error, loading: false });
      }
    } catch (err) {
      set({ error: "Failed to fetch movies", loading: false });
    }
  },
}));

export default useMovieStore;
