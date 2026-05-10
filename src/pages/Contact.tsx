import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    issue: "",
  });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.issue) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/support", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      console.log("RESPONSE:", data);

      if (data.message) {
        alert("✅ Issue submitted successfully");
        setForm({ name: "", email: "", issue: "" });
      } else {
        alert("❌ Failed to submit issue");
      }

    } catch (err) {
      console.error(err);
      alert("❌ Server not running");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-black/40 backdrop-blur-md border border-cyan-500/20 rounded-2xl p-8 shadow-[0_0_30px_#00F5FF]">

        <h1 className="text-3xl font-bold text-center text-cyan-400 mb-6">
          Contact & Support
        </h1>

        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full mb-4 px-4 py-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-400 outline-none"
        />

        <input
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full mb-4 px-4 py-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-400 outline-none"
        />

        <textarea
          placeholder="Describe your issue..."
          value={form.issue}
          onChange={(e) => setForm({ ...form, issue: e.target.value })}
          className="w-full mb-4 px-4 py-3 rounded-lg bg-black/50 border border-gray-700 focus:border-cyan-400 outline-none"
        />

        <button
          onClick={handleSubmit}
          className="w-full py-3 rounded-full bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-semibold shadow-[0_0_20px_#00F5FF] hover:scale-105 transition"
        >
          Submit Issue
        </button>

      </div>
    </div>
  );
}