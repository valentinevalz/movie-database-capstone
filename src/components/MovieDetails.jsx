import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/movieService";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      const data = await getMovieDetails(id);
      setMovie(data);
    };
    fetchDetails();
  }, [id]);

  if (!movie) {
    return <p className="p-6">Loading movie details...</p>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/" className="text-blue-500 underline">← Back to Search</Link>
      <div className="mt-4 flex flex-col md:flex-row gap-6">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
          alt={movie.Title}
          className="w-64 rounded shadow"
        />
        <div>
          <h2 className="text-2xl font-bold">{movie.Title}</h2>
          <p className="text-gray-600">{movie.Year} • {movie.Runtime}</p>
          <p className="mt-2"><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p className="mt-4">{movie.Plot}</p>
          <p className="mt-2"><strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
