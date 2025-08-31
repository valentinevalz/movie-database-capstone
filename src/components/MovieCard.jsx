// src/components/MovieCard.jsx
export default function MovieCard({ movie }) {
  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
      <img
        src={poster}
        alt={movie.Title}
        className="w-full h-72 object-cover"
        loading="lazy"
      />
      <div className="p-3">
        <h3 className="text-white font-semibold line-clamp-1">{movie.Title}</h3>
        <p className="text-gray-400 text-sm">{movie.Year} • {movie.Type}</p>
      </div>
    </div>
  );
}
