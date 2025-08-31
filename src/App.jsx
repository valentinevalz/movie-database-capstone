// src/App.jsx
import { useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import Pagination from "./components/Pagination";
import useMovieStore from "./store/movieStore";

export default function App() {
  const { fetchMovies, query, page } = useMovieStore();

  // Load default results on first render (from store's default query)
  useEffect(() => {
    fetchMovies({ query, page });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="py-6">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-center">
            🎬 Movie Database
          </h1>
          <p className="text-center text-gray-400 mt-2">
            Search titles and explore by pages using the OMDb API
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-12">
        <SearchBar />
        <div className="mt-6">
          <MovieList />
          <Pagination />
        </div>
      </main>

      <footer className="text-center text-gray-600 py-6 text-sm">
        Built with React + Vite + Tailwind • OMDb API
      </footer>
    </div>
  );
}
