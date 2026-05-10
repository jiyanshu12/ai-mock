import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function InterviewSelect() {
  const navigate = useNavigate();

  const [roles, setRoles] = useState<string[]>([]);
  const [loadingRole, setLoadingRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  /* 🔥 VALID TOKEN CHECK */
  const isValidToken = (token: string | null) => {
    return (
      token &&
      token !== "undefined" &&
      token !== "null" &&
      token.length > 20
    );
  };

  /* ---------------- AUTH CHECK ---------------- */
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!isValidToken(token)) {
      localStorage.clear();
      navigate("/login");
      return;
    }

    fetchRoles();
  }, [navigate]);

  /* ---------------- FETCH ROLES ---------------- */
  const fetchRoles = async () => {
    try {
      const res = await fetch("http://localhost:5000/questions");

      if (!res.ok) throw new Error();

      const data = await res.json();

      const uniqueRoles = [
        ...new Set(data.map((q: any) => q.role)),
      ];

      setRoles(uniqueRoles);
    } catch {
      alert("Failed to load roles");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- START INTERVIEW ---------------- */
  const handleStart = async (role: string) => {
    try {
      setLoadingRole(role);

      const token = localStorage.getItem("token");

      if (!isValidToken(token)) {
        localStorage.clear();
        navigate("/login");
        return;
      }

      const res = await fetch("http://localhost:5000/start-interview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ role }),
      });

      if (res.status === 401) {
        localStorage.clear();
        navigate("/login");
        return;
      }

      const data = await res.json();

      if (!res.ok || !data.length) {
        alert(data.error || "No questions available");
        return;
      }

      localStorage.setItem("questions", JSON.stringify(data));
      localStorage.setItem("currentIndex", "0");

      navigate("/interview");

    } catch {
      alert("Server error");
    } finally {
      setLoadingRole(null);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white px-6 md:px-16 py-16">

      {/* HEADER */}
      <h1 className="text-4xl font-bold text-center text-cyan-400 mb-12">
        Select Your Interview
      </h1>

      {/* LOADING */}
      {loading ? (
        <div className="flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
        </div>
      ) : roles.length === 0 ? (
        <p className="text-center text-gray-400">
          No interview roles available
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {roles.map((role, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-black/40 backdrop-blur-md border border-cyan-500/20 p-8 rounded-2xl shadow-[0_0_20px_#00F5FF] transition"
            >
              <h2 className="text-2xl font-bold mb-4 capitalize">
                {role} Interview
              </h2>

              <p className="text-gray-400 text-sm mb-4">
                Test your knowledge and skills with real interview questions.
              </p>

              <button
                onClick={() => handleStart(role)}
                disabled={loadingRole === role}
                className="mt-4 px-6 py-2 bg-cyan-500 text-black rounded-lg font-semibold hover:scale-105 transition disabled:opacity-50"
              >
                {loadingRole === role ? "Starting..." : "Start Interview"}
              </button>
            </motion.div>
          ))}

        </div>
      )}

    </div>
  );
}