// src/components/MovieList.jsx
import useMovieStore from "../store/movieStore";
import MovieCard from "./MovieCard";

export default function MovieList() {
  const { movies, loading, error, query } = useMovieStore();

  if (loading) {
    return (
      <div className="text-center text-gray-300 mt-10">⏳ Loading…</div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-400 mt-10">
        {error}
      </div>
    );
  }

  if (!movies.length) {
    return (
      <div className="text-center text-gray-400 mt-10">
        {query ? "No movies found." : "Try a search to get started."}
      </div>
    );
  }

  return (
    <div className="grid gap-5 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {movies.map((m) => (
        <MovieCard key={m.imdbID} movie={m} />
      ))}
    </div>
  );
}
