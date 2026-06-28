const API_KEY = "8a5b5f58";

export const searchMovieByGenre = async (query) => {
  const res = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(query)}&type=movie&apikey=${API_KEY}`);
  const data = await res.json();
  return data.Search || [];
};

export const fetchMovieDetails = async (imdbID) => {
  const res = await fetch(`https://www.omdbapi.com/?i=${imdbID}&plot=full&apikey=${API_KEY}`);
  return res.json();
};