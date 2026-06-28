import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const CATEGORIES = [
  { id: "action", label: "Action", emoji: "💥" },
  { id: "comedy", label: "Comedy", emoji: "😂" },
  { id: "drama", label: "Drama", emoji: "🎭" },
  { id: "music", label: "Music", emoji: "🎵" },
  { id: "sports", label: "Sports", emoji: "⚽" },
  { id: "thriller", label: "Thriller", emoji: "😱" },
  { id: "fantasy", label: "Fantasy", emoji: "🧙" },
  { id: "romance", label: "Romance", emoji: "❤️" },
];

export default function Categories() {
  const [selected, setSelected] = useState([]);
  const setCategories = useStore((state) => state.setCategories);
  const navigate = useNavigate();

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selected.length >= 3) {
      setCategories(selected);
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{ background: "radial-gradient(ellipse at top, #1a1400 0%, #000000 70%)" }}>

      {/* Gold glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #f59e0b, transparent)" }} />

      <div className="relative w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4"
            style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>
            <span className="text-2xl">🎯</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">What are you into?</h1>
          <p className="text-gray-500">Pick at least 3 categories to personalize your experience</p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {CATEGORIES.map(({ id, label, emoji }) => {
            const isSelected = selected.includes(id);
            return (
              <button
                key={id}
                onClick={() => toggle(id)}
                className="relative flex flex-col items-center justify-center gap-3 p-6 rounded-2xl transition-all duration-200 cursor-pointer"
                style={{
                  background: isSelected ? "linear-gradient(145deg, #1a1200, #2a1f00)" : "#111111",
                  border: isSelected ? "1px solid #f59e0b" : "1px solid #2a2a2a",
                  boxShadow: isSelected ? "0 0 20px rgba(245, 158, 11, 0.2)" : "none",
                  transform: isSelected ? "scale(1.05)" : "scale(1)",
                }}
              >
                {isSelected && (
                  <span className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center text-xs text-black font-bold"
                    style={{ background: "#f59e0b" }}>✓</span>
                )}
                <span className="text-4xl">{emoji}</span>
                <span className="text-sm font-medium" style={{ color: isSelected ? "#f59e0b" : "#9ca3af" }}>
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Counter */}
        <div className="text-center mb-4">
          <span className="text-gray-500 text-sm">
            {selected.length} selected
            {selected.length < 3 && (
              <span className="text-amber-500"> — pick {3 - selected.length} more</span>
            )}
          </span>
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          disabled={selected.length < 3}
          className="w-full py-3 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200"
          style={{
            background: selected.length >= 3
              ? "linear-gradient(135deg, #f59e0b, #d97706)"
              : "#1a1a1a",
            color: selected.length >= 3 ? "#000" : "#4b5563",
            border: selected.length >= 3 ? "none" : "1px solid #2a2a2a",
            boxShadow: selected.length >= 3 ? "0 4px 20px rgba(245, 158, 11, 0.3)" : "none",
            cursor: selected.length >= 3 ? "pointer" : "not-allowed",
          }}
        >
          {selected.length >= 3 ? "Continue to Dashboard →" : "Select at least 3 categories"}
        </button>
      </div>
    </div>
  );
}