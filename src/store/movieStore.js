// src/store/movieStore.js
import { create } from "zustand";
import { searchMovies } from "../api/omdbApi";

const PAGE_SIZE = 10; // OMDb returns 10 results per page

const useMovieStore = create((set, get) => ({
  // state
  query: "batman",       // default query to show initial results
  page: 1,
  totalResults: 0,
  movies: [],
  loading: false,
  error: null,

  // actions
  setQuery: (q) => set({ query: q }),
  setPage: (p) => set({ page: p }),

  fetchMovies: async (opts = {}) => {
    const state = get();
    const query = opts.query ?? state.query;
    const page = opts.page ?? state.page;

    if (!query) {
      set({ movies: [], totalResults: 0, error: null });
      return;
    }

    set({ loading: true, error: null });

    const data = await searchMovies(query, page);

    if (data.Response === "True") {
      const total = Number(data.totalResults || 0);
      set({
        movies: data.Search || [],
        totalResults: total,
        loading: false,
        error: null,
        query,
        page,
      });
    } else {
      set({
        movies: [],
        totalResults: 0,
        loading: false,
        error: data.Error || "No results",
        query,
        page,
      });
    }
  },

  nextPage: () => {
    const { page, totalResults, fetchMovies, query } = get();
    const maxPage = Math.ceil((totalResults || 0) / PAGE_SIZE) || 1;
    if (page < maxPage) {
      const newPage = page + 1;
      set({ page: newPage });
      fetchMovies({ page: newPage, query });
    }
  },

  prevPage: () => {
    const { page, fetchMovies, query } = get();
    if (page > 1) {
      const newPage = page - 1;
      set({ page: newPage });
      fetchMovies({ page: newPage, query });
    }
  },
}));

export default useMovieStore;
