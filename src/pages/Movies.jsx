import { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import { useNavigate } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import { searchMovieByGenre } from "../services/movieApi";

export default function Movies() {
  const { categories } = useStore();
  const navigate = useNavigate();
  const [moviesByCategory, setMoviesByCategory] = useState({});
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      const results = {};
      for (const cat of categories) {
        try { results[cat] = await searchMovieByGenre(cat); }
        catch { results[cat] = []; }
      }
      setMoviesByCategory(results);
      setLoading(false);
    };
    fetchAll();
  }, [categories]);

  return (
    <div className="min-h-screen p-6"
      style={{ background: "radial-gradient(ellipse at top, #1a1400 0%, #000000 70%)" }}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
            style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>🎬</div>
          <span className="text-white font-bold text-xl">Movies</span>
        </div>
        <button onClick={() => navigate("/dashboard")}
          className="px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-105"
          style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#f59e0b" }}>
          ← Dashboard
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="text-amber-500 text-lg">Loading movies...</div>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(moviesByCategory).map(([category, movies]) => (
            movies.length > 0 && (
              <div key={category}>
                <h2 className="text-white font-bold text-lg capitalize mb-4">
                  <span style={{ color: "#f59e0b" }}>#{category}</span> Movies
                </h2>
                <div className="flex gap-4 overflow-x-auto pb-4"
                  style={{ scrollbarWidth: "thin", scrollbarColor: "#f59e0b #111" }}>
                  {movies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie} onClick={setSelectedMovie} />
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      )}
      {selectedMovie && <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />}
    </div>
  );
}