// src/components/MovieList.jsx
import useMovieStore from "../store/movieStore";
import MovieCard from "./MovieCard";

export default function MovieList() {
  const { movies, loading, error } = useMovieStore();

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (movies.length === 0) return <p>No movies found</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}
