# 🎬 Movie Database App

A React + Vite project to search and display movies using an external API.

---

## 🚀 Project Structure
- `src/store/movieStore.js` → Zustand store for managing movie state
- `src/components/MovieCard.jsx` → Displays individual movie details
- `src/components/MovieList.jsx` → Lists all movies returned from API
- `src/components/SearchBar.jsx` → Search input for fetching movies

---

## 📌 Week 4 Progress Log
- ✅ Connected API with environment variables
- ✅ Built `MovieCard`, `MovieList`, and `SearchBar`
- ✅ Zustand store (`movieStore.js`) for state management
- ✅ App renders movies dynamically (when valid API is provided)

---

## 🔜 Next Steps
- Add pagination for results
- Implement loading spinners + error states
- Improve styling with Tailwind or CSS Modules
- Write unit tests for components


## ✅ Current Features
- Search movies via OMDb (env-based API key)
- Results list with posters, title, year, type
- Pagination (prev/next), showing total pages/results
- Loading and error states
- Clean, responsive UI with Tailwind

## 🔧 Tech Stack
- React + Vite
- Zustand (global state)
- Tailwind CSS
- OMDb API

## 🔐 Environment
Create `.env` at project root:

