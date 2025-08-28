// src/components/MovieCard.jsx
export default function MovieCard({ movie }) {
  return (
    <div className="border rounded shadow p-2 w-48">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"}
        alt={movie.Title}
        className="w-full h-64 object-cover rounded"
      />
      <h2 className="text-lg font-bold mt-2">{movie.Title}</h2>
      <p className="text-gray-500">{movie.Year}</p>
    </div>
  );
}
