const API_KEY = "2806ad2d0d614e069f10c79da81f4708";

export const fetchTopHeadlines = async (category = "general") => {
  const res = await fetch(
    `https://newsapi.org/v2/top-headlines?category=${category}&language=en&pageSize=10&apiKey=${API_KEY}`
  );
  const data = await res.json();
  return data.articles || [];
};