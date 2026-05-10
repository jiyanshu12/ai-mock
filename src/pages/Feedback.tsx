import { useNavigate } from "react-router-dom";

export default function Feedback() {
  const navigate = useNavigate();

  const userAnswer =
    "Middleware is a function that sits between client and server";

  const feedbackText = `
Your answer needs improvement. Middleware acts as a bridge between request and response in web applications.
It handles tasks like authentication, logging, and error handling.

Technical Score: 4/10
Communication Score: 5/10

Suggestion:
Explain clearly with real-world examples and structure your answer properly.
`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white px-6 md:px-16 py-12">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-cyan-400 mb-10 text-center">
        AI Feedback & Analysis
      </h1>

      {/* MAIN GRID */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* LEFT - USER ANSWER */}
        <div className="bg-black/40 backdrop-blur-md border border-cyan-500/20 p-6 rounded-2xl shadow-[0_0_25px_#00F5FF]">

          <h2 className="text-xl font-semibold text-green-400 mb-4">
            Your Answer
          </h2>

          <p className="text-gray-300 leading-relaxed">
            {userAnswer}
          </p>
        </div>

        {/* RIGHT - FEEDBACK */}
        <div className="bg-black/40 backdrop-blur-md border border-purple-500/20 p-6 rounded-2xl shadow-[0_0_25px_#a855f7]">

          <h2 className="text-xl font-semibold text-purple-400 mb-4">
            Feedback
          </h2>

          <p className="text-gray-300 whitespace-pre-line leading-relaxed">
            {feedbackText}
          </p>
        </div>

      </div>

      {/* BUTTONS */}
      <div className="flex justify-center gap-6 mt-12">

        <button
          onClick={() => navigate("/interview")}
          className="px-6 py-3 bg-gray-700 rounded-lg hover:scale-105 transition"
        >
          Previous Question
        </button>

        <button
          onClick={() => navigate("/interview")}
          className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-semibold rounded-lg hover:scale-105 transition"
        >
          Next Question
        </button>

      </div>
    </div>
  );
}