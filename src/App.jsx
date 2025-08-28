// src/App.jsx
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";

function App() {
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🎬 Movie Database</h1>
      <SearchBar />
      <MovieList />
    </div>
  );
}

export default App;
