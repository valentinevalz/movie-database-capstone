// src/components/SearchBar.jsx
import { useState } from "react";
import useMovieStore from "../store/movieStore";

export default function SearchBar() {
  const [input, setInput] = useState("");
  const { setQuery, setPage, fetchMovies, loading } = useMovieStore();

  const onSubmit = (e) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setQuery(q);
    setPage(1);
    fetchMovies({ query: q, page: 1 });
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") onSubmit(e); // Enter-to-search
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form
        onSubmit={onSubmit}
        className="flex items-stretch gap-2 bg-gray-900 p-2 rounded-xl shadow"
      >
        <input
          type="text"
          placeholder="Search for a movie (e.g., Inception)…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="flex-1 rounded-lg px-4 py-2 bg-gray-800 text-white placeholder-gray-400 outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Searching…" : "Search"}
        </button>
      </form>
    </div>
  );
}
