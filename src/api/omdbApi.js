import axios from "axios";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        s: query,
        apikey: API_KEY,
      },
    });

    // OMDb returns { Response: "False", Error: "Movie not found!" } if nothing found
    if (response.data.Response === "True") {
      return response.data.Search;
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
};
