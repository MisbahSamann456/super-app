export default function CategoryCard({ id, label, emoji, isSelected, onToggle }) {
  return (
    <button onClick={() => onToggle(id)}
      className="relative flex flex-col items-center justify-center gap-3 p-6 rounded-2xl transition-all duration-200 cursor-pointer"
      style={{
        background: isSelected ? "linear-gradient(145deg, #1a1200, #2a1f00)" : "#111111",
        border: isSelected ? "1px solid #f59e0b" : "1px solid #2a2a2a",
        boxShadow: isSelected ? "0 0 20px rgba(245, 158, 11, 0.2)" : "none",
        transform: isSelected ? "scale(1.05)" : "scale(1)",
      }}>
      {isSelected && (
        <span className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center text-xs text-black font-bold"
          style={{ background: "#f59e0b" }}>✓</span>
      )}
      <span className="text-4xl">{emoji}</span>
      <span className="text-sm font-medium" style={{ color: isSelected ? "#f59e0b" : "#9ca3af" }}>{label}</span>
    </button>
  );
}