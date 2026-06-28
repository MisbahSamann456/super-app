import axios from "axios";

const weatherClient = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

const newsClient = axios.create({
  baseURL: "https://newsapi.org/v2",
});

const movieClient = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

export const fetchCurrentWeather = async (city, apiKey) => {
  try {
    const response = await weatherClient.get(
      `/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
    );
    return response.data;
  } catch (error) {
    console.error("Weather service failure:", error);
    throw error;
  }
};

export const fetchTopHeadlines = async (category = "general", apiKey) => {
  try {
    const response = await newsClient.get(
      `/top-headlines?category=${category}&language=en&apiKey=${apiKey}`
    );
    return response.data.articles || [];
  } catch (error) {
    console.error("News service failure:", error);
    throw error;
  }
};

export const searchMovieByGenre = async (query, apiKey) => {
  try {
    const response = await movieClient.get(
      `/?s=${encodeURIComponent(query)}&type=movie&apikey=${apiKey}`
    );
    return response.data.Search || [];
  } catch (error) {
    console.error("Movie query service failure:", error);
    throw error;
  }
};

export const fetchMovieDetails = async (imdbID, apiKey) => {
  try {
    const response = await movieClient.get(
      `/?i=${imdbID}&plot=full&apikey=${apiKey}`
    );
    return response.data;
  } catch (error) {
    console.error("Movie detail payload query error:", error);
    throw error;
  }
};