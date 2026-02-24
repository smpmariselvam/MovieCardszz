import { useState } from "react";
import { searchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (pageNumber = 1) => {
    if (!query) return;

    setLoading(true);
    const data = await searchMovies(query, pageNumber, type);

    if (data.Response === "True") {
      setMovies(data.Search);
      setError("");
    } else {
      setMovies([]);
      setError(data.Error);
    }

    setLoading(false);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">

      {/* Search Section */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">

        <input
          type="text"
          placeholder="Search movies..."
          className="border p-2 w-full rounded"
          onChange={(e) => setQuery(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All</option>
          <option value="movie">Movie</option>
          <option value="series">Series</option>
          <option value="episode">Episode</option>
        </select>

        <button
          onClick={() => {
            setPage(1);
            handleSearch(1);
          }}
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && <p className="text-center">Loading...</p>}

      {/* Error */}
      {error && <p className="text-red-500 text-center">{error}</p>}

      {/* No Results */}
      {!loading && movies.length === 0 && query && !error && (
        <p className="text-center">No results found.</p>
      )}

      {/* Movies Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      {/* Pagination */}
      {movies.length > 0 && (
        <Pagination
          page={page}
          setPage={setPage}
          onSearch={handleSearch}
        />
      )}
    </div>
  );
};

export default Home;