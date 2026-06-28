import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

export default function RegistrationForm() {
  const { setUser } = useStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", username: "", email: "", mobile: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = "Name is required.";
    if (!/^[a-zA-Z0-9]+$/.test(formData.username)) e.username = "Username must be alphanumeric.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = "Enter a valid email.";
    if (!/^\d{10}$/.test(formData.mobile)) e.mobile = "Mobile must be exactly 10 digits.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      localStorage.setItem("super_app_user", JSON.stringify(formData));
      setUser(formData);
      navigate("/categories");
    }
  };

  const handleChange = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
      <button type="submit" className="w-full py-3 rounded-lg font-semibold text-black text-sm tracking-wide transition-all duration-200 hover:scale-[1.02]"
        style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)", boxShadow: "0 4px 20px rgba(245, 158, 11, 0.3)" }}>
        Create Account →
      </button>
    </form>
  );
}