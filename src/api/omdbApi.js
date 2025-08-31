// src/api/omdbApi.js

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

/**
 * Search movies by title with pagination
 * @param {string} query
 * @param {number} page
 * @returns {Promise<{Response:string, Search?:Array, Error?:string, totalResults?:string}>}
 */
export async function searchMovies(query, page = 1) {
  if (!query) return { Response: "False", Error: "Empty query" };

  const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(
    query
  )}&page=${page}`;

  try {
    const res = await fetch(url);
    return await res.json();
  } catch (err) {
    console.error("searchMovies error:", err);
    return { Response: "False", Error: "Network error" };
  }
}

/**
 * Get detailed info by IMDb ID
 * @param {string} imdbID
 */
export async function getMovieDetails(imdbID) {
  if (!imdbID) return { Response: "False", Error: "No IMDb ID" };
  const url = `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`;

  try {
    const res = await fetch(url);
    return await res.json();
  } catch (err) {
    console.error("getMovieDetails error:", err);
    return { Response: "False", Error: "Network error" };
  }
}
