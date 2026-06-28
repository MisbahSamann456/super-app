import { useState, useEffect } from "react";
import { fetchTopHeadlines } from "../services/newsApi";

export default function NewsWidget() {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTopHeadlines().then(setArticles).catch(() => setError("Failed to load news.")).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!articles.length) return;
    const interval = setInterval(() => setIndex((p) => (p + 1) % articles.length), 2000);
    return () => clearInterval(interval);
  }, [articles]);

  const article = articles[index];

  return (
    <div className="rounded-2xl p-6 h-full flex flex-col" style={{ background: "#111", border: "1px solid #2a2a2a" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-amber-500 font-semibold text-sm uppercase tracking-wider">📰 News</h3>
        {articles.length > 0 && <span className="text-gray-600 text-xs">{index + 1} / {articles.length}</span>}
      </div>
      {loading && <p className="text-gray-500 text-sm text-center mt-4">Loading news...</p>}
      {error && <p className="text-red-400 text-sm text-center mt-4">{error}</p>}
      {article && !loading && (
        <div className="flex-1 flex flex-col">
          {article.urlToImage && (
            <img src={article.urlToImage} alt="news" className="w-full h-36 object-cover rounded-xl mb-4"
              onError={(e) => e.target.style.display = "none"} />
          )}
          <p className="text-white font-semibold text-sm leading-snug mb-2 line-clamp-2">{article.title}</p>
          <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">{article.description}</p>
          <div className="flex items-center justify-between mt-auto pt-3">
            <span className="text-amber-500 text-xs">{article.source?.name}</span>
            <div className="flex gap-1">
              {articles.map((_, i) => (
                <div key={i} onClick={() => setIndex(i)} className="w-1.5 h-1.5 rounded-full cursor-pointer"
                  style={{ background: i === index ? "#f59e0b" : "#2a2a2a" }} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}