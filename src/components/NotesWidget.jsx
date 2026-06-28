import { useStore } from "../store/useStore";

export default function NotesWidget() {
  const { notes, setNotes } = useStore();
  return (
    <div className="rounded-2xl p-6 h-full flex flex-col" style={{ background: "#111", border: "1px solid #2a2a2a" }}>
      <h3 className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-4">📝 Notes</h3>
      <textarea value={notes} onChange={(e) => setNotes(e.target.value)}
        placeholder="Write your notes here... (auto-saved)"
        className="flex-1 w-full rounded-lg p-3 text-white text-sm placeholder-gray-600 outline-none resize-none"
        style={{ background: "#0a0a0a", border: "1px solid #2a2a2a", minHeight: "150px" }} />
      <div className="flex justify-between items-center mt-3">
        <span className="text-gray-600 text-xs">{notes.length} characters</span>
        <button onClick={() => setNotes("")} className="text-xs px-3 py-1 rounded-lg"
          style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#9ca3af" }}>Clear</button>
      </div>
    </div>
  );
}