// src/components/Pagination.jsx
import useMovieStore from "../store/movieStore";

export default function Pagination() {
  const { page, totalResults, movies, nextPage, prevPage } = useMovieStore();
  const total = Number(totalResults || 0);
  const maxPage = Math.max(1, Math.ceil(total / 10));

  if (!movies.length) return null;

  return (
    <div className="flex items-center justify-center gap-3 mt-6">
      <button
        onClick={prevPage}
        disabled={page <= 1}
        className="px-4 py-2 rounded-lg bg-gray-800 text-white disabled:opacity-40 hover:bg-gray-700"
      >
        ← Previous
      </button>

      <span className="text-gray-300 text-sm">
        Page <span className="font-semibold text-white">{page}</span> of{" "}
        <span className="font-semibold text-white">{maxPage}</span>
        {total ? ` • ${total} results` : ""}
      </span>

      <button
        onClick={nextPage}
        disabled={page >= maxPage}
        className="px-4 py-2 rounded-lg bg-gray-800 text-white disabled:opacity-40 hover:bg-gray-700"
      >
        Next →
      </button>
    </div>
  );
}
