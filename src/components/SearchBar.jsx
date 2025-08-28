// src/components/SearchBar.jsx
import { useState } from "react";
import useMovieStore from "../store/movieStore";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const fetchMovies = useMovieStore((state) => state.fetchMovies);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchMovies(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 mb-4">
      <input
        type="text"
        placeholder="Search for a movie..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2 rounded w-full"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Search
      </button>
    </form>
  );
}
