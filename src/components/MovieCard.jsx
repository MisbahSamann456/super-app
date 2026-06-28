export default function MovieCard({ movie, onClick }) {
  return (
    <div onClick={() => onClick(movie)}
      className="rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:scale-105 flex-shrink-0 w-36"
      style={{ border: "1px solid #2a2a2a", boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }}>
      <img src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150x220?text=No+Image"}
        alt={movie.Title} className="w-full h-52 object-cover" />
      <div className="p-2" style={{ background: "#111" }}>
        <p className="text-white text-xs font-semibold truncate">{movie.Title}</p>
        <p className="text-gray-500 text-xs">{movie.Year}</p>
      </div>
    </div>
  );
}