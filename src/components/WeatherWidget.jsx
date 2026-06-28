import { useState, useEffect } from "react";
import { fetchCurrentWeather } from "../services/weatherApi";

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadWeather = async (city) => {
    setLoading(true); setError("");
    try {
      const data = await fetchCurrentWeather(city);
      setWeather(data);
    } catch { setError("City not found. Try another."); }
    setLoading(false);
  };

  useEffect(() => { loadWeather("London"); }, []);

  const icons = { Clear: "☀️", Clouds: "☁️", Rain: "🌧️", Drizzle: "🌦️", Thunderstorm: "⛈️", Snow: "❄️", Mist: "🌫️" };

  return (
    <div className="rounded-2xl p-6 h-full flex flex-col" style={{ background: "#111", border: "1px solid #2a2a2a" }}>
      <h3 className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-4">🌤 Weather</h3>
      <div className="flex gap-2 mb-4">
        <input type="text" placeholder="Enter city..." value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && loadWeather(input)}
          className="flex-1 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-600 outline-none"
          style={{ background: "#0a0a0a", border: "1px solid #2a2a2a" }} />
        <button onClick={() => loadWeather(input)} className="px-3 py-2 rounded-lg text-black text-sm font-semibold"
          style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>Go</button>
      </div>
      {loading && <p className="text-gray-500 text-sm text-center">Loading...</p>}
      {error && <p className="text-red-400 text-sm text-center">{error}</p>}
      {weather && !loading && (
        <div className="flex-1">
          <div className="text-center mb-4">
            <div className="text-6xl mb-2">{icons[weather.weather[0].main] || "🌡️"}</div>
            <div className="text-4xl font-bold text-white">{Math.round(weather.main.temp)}°C</div>
            <div className="text-gray-400 text-sm capitalize mt-1">{weather.weather[0].description}</div>
            <div className="text-amber-500 font-semibold mt-1">{weather.name}</div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[["Humidity", `${weather.main.humidity}%`], ["Pressure", `${weather.main.pressure}hPa`], ["Wind", `${weather.wind.speed}m/s`]].map(([label, value]) => (
              <div key={label} className="rounded-xl p-3 text-center" style={{ background: "#0a0a0a", border: "1px solid #2a2a2a" }}>
                <div className="text-white text-sm font-semibold">{value}</div>
                <div className="text-gray-600 text-xs mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}