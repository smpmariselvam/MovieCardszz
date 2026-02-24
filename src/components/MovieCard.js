import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300"
        }
        alt={movie.Title}
        className="w-full h-64 object-cover rounded"
      />

      <h2 className="text-lg font-bold mt-3">{movie.Title}</h2>
      <p className="text-gray-600">{movie.Year}</p>

      <Link
        to={`/movie/${movie.imdbID}`}
        className="text-blue-600 font-semibold mt-2 block"
      >
        View Details
      </Link>
    </div>
  );
};

export default MovieCard;