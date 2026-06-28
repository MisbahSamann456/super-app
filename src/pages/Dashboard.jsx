import { useStore } from "../store/useStore";
import { useNavigate } from "react-router-dom";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import NotesWidget from "../components/NotesWidget";

function ProfileWidget({ user, categories }) {
  return (
    <div className="rounded-2xl p-6 h-full" style={{ background: "#111", border: "1px solid #2a2a2a" }}>
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold text-black"
          style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>
          {user.name?.[0]?.toUpperCase()}
        </div>
        <div>
          <h2 className="text-white font-bold text-lg">{user.name}</h2>
          <p className="text-gray-500 text-sm">@{user.username}</p>
        </div>
      </div>
      <div className="space-y-2 text-sm mb-4">
        <p className="text-gray-400">📧 {user.email}</p>
        <p className="text-gray-400">📱 {user.mobile}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <span key={cat} className="px-3 py-1 rounded-full text-xs font-medium capitalize"
            style={{ background: "#1a1200", border: "1px solid #f59e0b", color: "#f59e0b" }}>{cat}</span>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, categories, resetStore } = useStore();
  const navigate = useNavigate();

const handleLogout = () => {
  resetStore();
  navigate("/");
};

  return (
    <div className="min-h-screen p-6"
      style={{ background: "radial-gradient(ellipse at top, #1a1400 0%, #000000 70%)" }}>

      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
            style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>⚡</div>
          <span className="text-white font-bold text-xl">Super App</span>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate("/movies")}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-black transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>
            🎬 Movies
          </button>
          <button onClick={handleLogout}
            className="px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-105"
            style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#9ca3af" }}>
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Top Widgets Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProfileWidget user={user} categories={categories} />
        <TimerWidget />
        <NotesWidget />
      </div>

      {/* Bottom Widgets Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <WeatherWidget />
        <NewsWidget />
      </div>
    </div>
  );
}