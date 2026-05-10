import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", // 🔥 default role
  });

  const handleSignup = async (e: any) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.message) {
        alert("Signup successful");
        navigate("/login");
      } else {
        alert(data.error || "Signup failed");
      }

    } catch (err) {
      alert("Server error. Make sure backend is running.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-black flex items-center justify-center px-6 text-white">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-black/40 backdrop-blur-md border border-cyan-500/20 rounded-2xl p-8 shadow-[0_0_30px_#00F5FF]"
      >

        <h1 className="text-3xl font-bold text-center text-cyan-400 mb-6">
          Create Account
        </h1>

        <form onSubmit={handleSignup} className="space-y-6">

          <input
            type="text"
            placeholder="Full Name"
            required
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="w-full px-4 py-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-400 outline-none"
          />

          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="w-full px-4 py-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-400 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            className="w-full px-4 py-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-400 outline-none"
          />

          {/* 🔥 ROLE SELECT */}
          <select
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
            className="w-full px-4 py-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-400 outline-none"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-semibold shadow-[0_0_20px_#00F5FF] hover:scale-105 transition"
          >
            Sign Up
          </button>

        </form>

        <p className="text-center mt-6 text-gray-400">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-cyan-400 cursor-pointer"
          >
            Login
          </span>
        </p>

      </motion.div>
    </div>
  );
}