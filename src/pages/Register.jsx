import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

export default function Register() {
  const { setUser, setCategories } = useStore();
  const navigate = useNavigate();
  const [mode, setMode] = useState("register");
  const [formData, setFormData] = useState({ name: "", username: "", email: "", mobile: "" });
  const [loginData, setLoginData] = useState({ email: "", username: "" });
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = "Name is required.";
    if (!/^[a-zA-Z0-9]+$/.test(formData.username)) e.username = "Username must be alphanumeric.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = "Enter a valid email.";
    if (!/^\d{10}$/.test(formData.mobile)) e.mobile = "Mobile must be exactly 10 digits.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (validate()) {
      localStorage.setItem("super_app_user", JSON.stringify(formData));
      setUser(formData);
      navigate("/categories");
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError("");
    const saved = localStorage.getItem("super_app_user");
    if (!saved) { setLoginError("No account found. Please register first."); return; }
    const savedUser = JSON.parse(saved);
    if (savedUser.email === loginData.email && savedUser.username === loginData.username) {
      setUser(savedUser);
      const savedCats = localStorage.getItem("super_app_categories");
      if (savedCats) { setCategories(JSON.parse(savedCats)); navigate("/dashboard"); }
      else navigate("/categories");
    } else {
      setLoginError("Email or username doesn't match. Try again.");
    }
  };

  const handleChange = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  return (
    <div className="min-h-screen flex"
      style={{ background: "radial-gradient(ellipse at top left, #1a1400 0%, #000000 60%)" }}>

      {/* ── Left Side Art Panel ── */}
      <div className="hidden lg:flex flex-col items-center justify-center flex-1 p-12 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, #f59e0b, transparent)" }} />
          <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, #f59e0b, transparent)" }} />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "linear-gradient(#f59e0b 1px, transparent 1px), linear-gradient(90deg, #f59e0b 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }} />

        <div className="relative z-10 text-center">
          {/* Logo */}
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl mb-8"
            style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)",
              boxShadow: "0 0 60px rgba(245,158,11,0.4)" }}>
            <span className="text-5xl">⚡</span>
          </div>

          <h1 className="text-5xl font-bold text-white mb-4">Super App</h1>
          <p className="text-gray-400 text-lg mb-12">Your all-in-one premium dashboard</p>

          {/* Feature list */}
          <div className="space-y-4 text-left">
            {[
              { icon: "🌤", title: "Live Weather", desc: "Real-time updates for any city" },
              { icon: "📰", title: "Latest News", desc: "Auto-rotating headlines" },
              { icon: "🎬", title: "Movie Discovery", desc: "Personalized recommendations" },
              { icon: "⏱", title: "Smart Timer", desc: "Countdown with progress tracking" },
              { icon: "📝", title: "Quick Notes", desc: "Auto-saved, always available" },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="flex items-center gap-4 p-4 rounded-2xl"
                style={{ background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.1)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: "rgba(245,158,11,0.15)" }}>{icon}</div>
                <div>
                  <p className="text-white font-semibold text-sm">{title}</p>
                  <p className="text-gray-500 text-xs">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="hidden lg:block w-px" style={{ background: "linear-gradient(to bottom, transparent, #2a2a2a, transparent)" }} />

      {/* ── Right Form Panel ── */}
      <div className="flex flex-col items-center justify-center flex-1 p-8">
        {/* Mobile logo */}
        <div className="lg:hidden text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>
            <span className="text-2xl">⚡</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-1">Super App</h1>
          <p className="text-gray-500 text-sm">Your all-in-one premium dashboard</p>
        </div>

        <div className="w-full max-w-md">
          {/* Tab Toggle */}
          <div className="flex rounded-xl p-1 mb-6"
            style={{ background: "#111", border: "1px solid #2a2a2a" }}>
            {["register", "login"].map((tab) => (
              <button key={tab} onClick={() => { setMode(tab); setErrors({}); setLoginError(""); }}
                className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 capitalize"
                style={{
                  background: mode === tab ? "linear-gradient(135deg, #f59e0b, #d97706)" : "transparent",
                  color: mode === tab ? "#000" : "#6b7280",
                }}>
                {tab === "register" ? "Create Account" : "Sign In"}
              </button>
            ))}
          </div>

          {/* Card */}
          <div className="rounded-2xl p-8"
            style={{ background: "linear-gradient(145deg, #111111, #1a1a1a)",
              border: "1px solid #2a2a2a", boxShadow: "0 0 40px rgba(245,158,11,0.08)" }}>

            {mode === "register" && (
              <>
                <h2 className="text-xl font-semibold text-white mb-1">Create Account</h2>
                <p className="text-gray-500 text-sm mb-6">Fill in your details to get started</p>
                <form onSubmit={handleRegister} className="space-y-4">
                  {[
                    { label: "Full Name", field: "name", type: "text", placeholder: "John Doe" },
                    { label: "Username", field: "username", type: "text", placeholder: "johndoe123" },
                    { label: "Email Address", field: "email", type: "email", placeholder: "john@example.com" },
                    { label: "Mobile Number", field: "mobile", type: "text", placeholder: "10-digit number" },
                  ].map(({ label, field, type, placeholder }) => (
                    <div key={field}>
                      <label className="block text-gray-400 text-xs font-medium mb-1 uppercase tracking-wider">{label}</label>
                      <input type={type} placeholder={placeholder} value={formData[field]} onChange={handleChange(field)}
                        className="w-full rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 outline-none transition-all duration-200"
                        style={{ background: "#0a0a0a", border: errors[field] ? "1px solid #ef4444" : "1px solid #2a2a2a" }}
                        onFocus={(e) => e.target.style.borderColor = "#f59e0b"}
                        onBlur={(e) => e.target.style.borderColor = errors[field] ? "#ef4444" : "#2a2a2a"}
                      />
                      {errors[field] && <p className="text-red-400 text-xs mt-1">⚠ {errors[field]}</p>}
                    </div>
                  ))}
                  <button type="submit"
                    className="w-full py-3 rounded-lg font-semibold text-black text-sm tracking-wide transition-all duration-200 hover:scale-[1.02] mt-2"
                    style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)", boxShadow: "0 4px 20px rgba(245,158,11,0.3)" }}>
                    Create Account →
                  </button>
                </form>
              </>
            )}

            {mode === "login" && (
              <>
                <h2 className="text-xl font-semibold text-white mb-1">Welcome Back</h2>
                <p className="text-gray-500 text-sm mb-6">Sign in to your account</p>
                <form onSubmit={handleLogin} className="space-y-4">
                  {[
                    { label: "Email Address", key: "email", type: "email", placeholder: "john@example.com" },
                    { label: "Username", key: "username", type: "text", placeholder: "johndoe123" },
                  ].map(({ label, key, type, placeholder }) => (
                    <div key={key}>
                      <label className="block text-gray-400 text-xs font-medium mb-1 uppercase tracking-wider">{label}</label>
                      <input type={type} placeholder={placeholder} value={loginData[key]}
                        onChange={(e) => setLoginData({ ...loginData, [key]: e.target.value })}
                        className="w-full rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 outline-none"
                        style={{ background: "#0a0a0a", border: "1px solid #2a2a2a" }}
                        onFocus={(e) => e.target.style.borderColor = "#f59e0b"}
                        onBlur={(e) => e.target.style.borderColor = "#2a2a2a"}
                      />
                    </div>
                  ))}
                  {loginError && <p className="text-red-400 text-xs">⚠ {loginError}</p>}
                  <button type="submit"
                    className="w-full py-3 rounded-lg font-semibold text-black text-sm tracking-wide transition-all duration-200 hover:scale-[1.02]"
                    style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)", boxShadow: "0 4px 20px rgba(245,158,11,0.3)" }}>
                    Sign In →
                  </button>
                </form>
              </>
            )}
          </div>
          <p className="text-center text-gray-600 text-xs mt-6">Super App © 2026 · Premium Experience</p>
        </div>
      </div>
    </div>
  );
}