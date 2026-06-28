import { useState, useEffect, useRef } from "react";

export default function TimerWidget() {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 });
  const [remaining, setRemaining] = useState(null);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running && remaining > 0) {
      intervalRef.current = setInterval(() => setRemaining((p) => p - 1), 1000);
    } else if (remaining === 0 && running) {
      setRunning(false);
      setFinished(true);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, remaining]);

  const start = () => {
    const total = time.h * 3600 + time.m * 60 + time.s;
    if (!total) return;
    setFinished(false);
    setRemaining(total);
    setRunning(true);
  };

  const display = remaining !== null ? remaining : time.h * 3600 + time.m * 60 + time.s;
  const hh = String(Math.floor(display / 3600)).padStart(2, "0");
  const mm = String(Math.floor((display % 3600) / 60)).padStart(2, "0");
  const ss = String(display % 60).padStart(2, "0");

  return (
    <>
      {/* Finished Modal */}
      {finished && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.85)" }}>
          <div className="rounded-2xl p-8 text-center w-80 relative overflow-hidden"
            style={{ background: "linear-gradient(145deg, #111, #1a1a1a)", border: "1px solid #f59e0b",
              boxShadow: "0 0 60px rgba(245,158,11,0.3)" }}>
            {/* Glow */}
            <div className="absolute inset-0 opacity-10 blur-2xl rounded-2xl"
              style={{ background: "radial-gradient(circle, #f59e0b, transparent)" }} />
            <div className="relative z-10">
              <div className="text-6xl mb-4 animate-bounce">⏰</div>
              <h2 className="text-white text-2xl font-bold mb-2">Time's Up!</h2>
              <p className="text-gray-400 text-sm mb-6">Your countdown timer has finished.</p>
              <div className="flex gap-3">
                <button onClick={() => { setFinished(false); setRemaining(null); }}
                  className="flex-1 py-3 rounded-xl text-black font-semibold text-sm transition-all hover:scale-105"
                  style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)",
                    boxShadow: "0 4px 20px rgba(245,158,11,0.4)" }}>
                  ✓ Done
                </button>
                <button onClick={() => { setFinished(false); start(); }}
                  className="flex-1 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
                  style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#9ca3af" }}>
                  🔁 Restart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Timer Widget */}
      <div className="rounded-2xl p-6 h-full flex flex-col"
        style={{ background: "#111", border: "1px solid #2a2a2a" }}>
        <h3 className="text-amber-500 font-semibold text-sm uppercase tracking-wider mb-4">⏱ Timer</h3>

        <div className="text-center text-5xl font-bold tracking-widest mb-6"
          style={{ color: remaining !== null && remaining <= 10 && running ? "#ef4444" : "white",
            transition: "color 0.3s" }}>
          {hh}:{mm}:{ss}
        </div>

        {remaining === null && (
          <div className="flex justify-center gap-3 mb-4">
            {[["h", "HH"], ["m", "MM"], ["s", "SS"]].map(([key, label]) => (
              <div key={key} className="flex flex-col items-center">
                <span className="text-gray-500 text-xs mb-1">{label}</span>
                <input type="number" min="0" max={key === "h" ? 23 : 59} value={time[key]}
                  onChange={(e) => setTime({ ...time, [key]: parseInt(e.target.value) || 0 })}
                  className="w-16 text-center rounded-lg py-2 text-white text-sm outline-none"
                  style={{ background: "#0a0a0a", border: "1px solid #2a2a2a" }} />
              </div>
            ))}
          </div>
        )}

        {/* Progress bar */}
        {remaining !== null && (
          <div className="w-full rounded-full h-1.5 mb-4" style={{ background: "#2a2a2a" }}>
            <div className="h-1.5 rounded-full transition-all duration-1000"
              style={{
                width: `${(remaining / (time.h * 3600 + time.m * 60 + time.s)) * 100}%`,
                background: remaining <= 10 ? "#ef4444" : "linear-gradient(90deg, #f59e0b, #d97706)"
              }} />
          </div>
        )}

        <div className="flex gap-2 mt-auto">
          {remaining === null ? (
            <button onClick={start} className="flex-1 py-2 rounded-lg text-black text-sm font-semibold"
              style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>Start</button>
          ) : (
            <>
              <button onClick={() => setRunning(!running)} className="flex-1 py-2 rounded-lg text-sm font-semibold"
                style={{ background: "#1a1a1a", border: "1px solid #f59e0b", color: "#f59e0b" }}>
                {running ? "Pause" : "Resume"}
              </button>
              <button onClick={() => { setRunning(false); setRemaining(null); }}
                className="flex-1 py-2 rounded-lg text-sm font-semibold"
                style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#9ca3af" }}>Reset</button>
            </>
          )}
        </div>
      </div>
    </>
  );
}