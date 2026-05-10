import { useNavigate } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#020617] border-t border-cyan-500/20 mt-10 text-gray-400">

      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3">

        {/* LEFT */}
        <span
          onClick={() => navigate("/")}
          className="cursor-pointer text-cyan-400 font-semibold tracking-wide hover:text-cyan-300 transition"
        >
          AI Interview
        </span>

        {/* CENTER */}
        <div className="flex gap-5 text-sm">
          <span onClick={() => navigate("/")} className="cursor-pointer hover:text-cyan-400 transition">Home</span>
          <span onClick={() => navigate("/interviews")} className="cursor-pointer hover:text-cyan-400 transition">Interview</span>
          <span onClick={() => navigate("/about")} className="cursor-pointer hover:text-cyan-400 transition">About</span>
          <span onClick={() => navigate("/contact")} className="cursor-pointer hover:text-cyan-400 transition">Contact</span>
        </div>

        {/* RIGHT */}
        <div className="flex gap-4 text-lg">
          <a
            href="https://github.com/YOUR_USERNAME"
            target="_blank"
            className="hover:text-cyan-400 transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/YOUR_USERNAME"
            target="_blank"
            className="hover:text-cyan-400 transition"
          >
            <FaLinkedin />
          </a>
        </div>

      </div>

      <div className="h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <p className="text-center text-xs py-2 text-gray-500">
        © {new Date().getFullYear()} AI Interview
      </p>

    </footer>
  );
}