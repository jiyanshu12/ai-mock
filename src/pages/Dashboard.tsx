import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

/* ---------- NAVBAR ---------- */
function Navbar() {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-black/30 backdrop-blur-md border-b border-cyan-500/20">

      {/* LOGO */}
      <h1
        onClick={() => navigate("/")}
        className="text-xl font-bold text-cyan-400 cursor-pointer"
      >
        🤖 CodeGenius
      </h1>

      {/* MENU */}
      <div className="flex gap-6 text-gray-300 font-medium items-center">

        <span onClick={() => navigate("/")} className="hover:text-cyan-400 cursor-pointer">
          Home
        </span>

        <span onClick={() => navigate("/interviews")} className="hover:text-cyan-400 cursor-pointer">
          Interviews
        </span>

        <span onClick={() => navigate("/about")} className="hover:text-cyan-400 cursor-pointer">
          About
        </span>

        <span onClick={() => navigate("/contact")} className="hover:text-cyan-400 cursor-pointer">
          Contact
        </span>

        {/* AUTH BUTTONS */}
        {isLoggedIn === "true" ? (
          <button
            onClick={() => {
              localStorage.removeItem("isLoggedIn");
              navigate("/");
            }}
            className="px-4 py-1 bg-red-500 rounded-lg text-white hover:scale-105 transition"
          >
            Logout
          </button>
        ) : (
          <>
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-1 border border-cyan-400 rounded-lg text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/signup")}
              className="px-4 py-1 bg-gradient-to-r from-cyan-400 to-pink-500 text-black rounded-lg font-semibold"
            >
              Signup
            </button>
          </>
        )}

      </div>
    </nav>
  );
}

/* ---------- DASHBOARD ---------- */
export default function Dashboard() {
  const navigate = useNavigate();

  const handleStart = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
      navigate("/interviews");
    } else {
      alert("Please login first!");
      navigate("/login");
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#020617] via-[#0f172a] to-black min-h-screen text-white">

      <Navbar />

      <div className="flex flex-col md:flex-row items-center justify-center px-6 md:px-20 py-20 gap-16">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl text-center md:text-left"
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Have your <br />
            <span className="text-cyan-400">best Mock</span> <br />
            interview session
          </h1>

          <p className="mt-6 text-gray-400 text-lg">
            Ace your interviews with AI-powered practice sessions.
          </p>

          <button
            onClick={handleStart}
            className="mt-8 px-10 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-semibold shadow-[0_0_25px_#00F5FF] hover:scale-110 transition"
          >
            🚀 Start Interview
          </button>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/ai-interview.png"
            alt="AI Interview"
            className="w-[300px] md:w-[420px] rounded-xl shadow-[0_0_50px_#00F5FF]"
          />
        </motion.div>

      </div>
    </div>
  );
}