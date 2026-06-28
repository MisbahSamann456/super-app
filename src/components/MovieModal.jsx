import { useState, useEffect } from "react";
import { fetchMovieDetails } from "../services/movieApi";

export default function MovieModal({ movie, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovieDetails(movie.imdbID).then(setDetails).finally(() => setLoading(false));
  }, [movie]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.85)" }} onClick={onClose}>
      <div className="relative w-full max-w-lg rounded-2xl overflow-hidden"
        style={{ background: "#111", border: "1px solid #2a2a2a" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center text-black font-bold"
          style={{ background: "#f59e0b" }}>✕</button>
        {loading ? (
          <div className="p-10 text-center text-gray-500">Loading...</div>
        ) : (
          <div className="flex flex-col sm:flex-row">
            <img src={details.Poster !== "N/A" ? details.Poster : "https://via.placeholder.com/200x300"}
              alt={details.Title} className="w-full sm:w-48 h-64 sm:h-auto object-cover flex-shrink-0" />
            <div className="p-5 flex flex-col gap-2 overflow-y-auto max-h-96">
              <h2 className="text-white font-bold text-lg">{details.Title}</h2>
              <div className="flex flex-wrap gap-2">
                {details.Genre?.split(", ").map((g) => (
                  <span key={g} className="px-2 py-0.5 rounded-full text-xs"
                    style={{ background: "#1a1200", border: "1px solid #f59e0b", color: "#f59e0b" }}>{g}</span>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[["⭐ Rating", details.imdbRating], ["⏱ Runtime", details.Runtime], ["📅 Year", details.Year], ["🌍 Language", details.Language]].map(([label, val]) => (
                  <div key={label} className="rounded-lg p-2" style={{ background: "#0a0a0a" }}>
                    <div className="text-gray-500">{label}</div>
                    <div className="text-white font-semibold">{val}</div>
                  </div>
                ))}
              </div>
              <p className="text-gray-400 text-xs leading-relaxed">{details.Plot}</p>
              <p className="text-gray-500 text-xs"><span className="text-amber-500">Cast: </span>{details.Actors}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}