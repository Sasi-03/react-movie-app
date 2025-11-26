import MovieCard from "./MovieCard";
import { useState, useEffect } from "react";
import "../../css/Home.css";
import { getPopularMovies, searchMovies } from "../../services/api";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load default movies on first render
  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        setLoading(true);
        const popularMovies = await getPopularMovies(); // ✅ await here
        setMovies(popularMovies);
        setError(null);
      } catch (err) {
        console.log(err);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!searchQuery.trim()) return; // don't search empty input

    try {
      setLoading(true);
      const results = await searchMovies(searchQuery); // ✅ call API

      if (results.length === 0) {
        setError("No movies found.");
      } else {
        setError(null);
      }

      setMovies(results);
    } catch (err) {
      console.log(err);
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {loading && <p className="info-text">Loading...</p>}
      {error && !loading && <p className="error-text">{error}</p>}

      <div className="movies-grid">
        {!loading &&
          movies.map((movie) => (
            <MovieCard movie={movie} key={movie.imdbID} /> // ✅ use imdbID
          ))}
      </div>
    </div>
  );
}
