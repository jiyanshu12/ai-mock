import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FinalFeedback() {
  const navigate = useNavigate();

  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);

  /* ---------------- LOAD DATA ---------------- */
  useEffect(() => {
    const storedScore = localStorage.getItem("final_score");
    const storedAnswers = localStorage.getItem("answers");

    if (storedScore) setScore(Number(storedScore));
    if (storedAnswers) setAnswers(JSON.parse(storedAnswers));
  }, []);

  /* ---------------- PERFORMANCE LABEL ---------------- */
  const getPerformance = () => {
    if (score >= 8) return { label: "Excellent 🚀", color: "text-green-400" };
    if (score >= 6) return { label: "Good 👍", color: "text-cyan-400" };
    if (score >= 4) return { label: "Average ⚠️", color: "text-yellow-400" };
    return { label: "Needs Improvement ❌", color: "text-red-400" };
  };

  const performance = getPerformance();

  /* ---------------- STATS ---------------- */
  const total = answers.length;
  const avgScore =
    total > 0
      ? (
          answers.reduce((sum, a) => sum + (a.score || 0), 0) / total
        ).toFixed(1)
      : "0";

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white px-6 md:px-16 py-16">

      {/* HEADER */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-cyan-400 mb-4">
          🎯 Final Interview Report
        </h1>
        <p className="text-gray-400">
          AI-Based Performance Analysis
        </p>
      </div>

      {/* SCORE CARD */}
      <div className="max-w-xl mx-auto bg-black/40 border border-cyan-500/20 rounded-2xl p-8 text-center mb-10 shadow-[0_0_30px_#00F5FF]">

        <h2 className="text-xl text-gray-400 mb-2">Overall Score</h2>

        <h1 className="text-6xl font-bold mb-4">
          {score}/10
        </h1>

        <p className={`text-xl ${performance.color}`}>
          {performance.label}
        </p>

        <p className="text-gray-400 mt-2 text-sm">
          Avg per question: {avgScore}
        </p>
      </div>

      {/* ANSWER ANALYSIS */}
      <div className="max-w-4xl mx-auto space-y-6">

        {answers.map((item, index) => (
          <div
            key={index}
            className="bg-black/40 border border-cyan-500/20 p-6 rounded-xl"
          >
            <h2 className="text-cyan-400 mb-2">
              Q{index + 1}: {item.question}
            </h2>

            <p className="mb-2 text-gray-300">
              <strong className="text-white">Your Answer:</strong>{" "}
              {item.answer || "No answer"}
            </p>

            <p className="mb-2 text-gray-400">
              <strong className="text-white">Feedback:</strong>{" "}
              {item.feedback || "No feedback"}
            </p>

            <p className="text-yellow-400">
              Score: {item.score || 0}/10
            </p>
          </div>
        ))}

      </div>

      {/* BUTTONS */}
      <div className="flex justify-center gap-6 mt-12">

        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-cyan-500 text-black rounded-lg font-semibold"
        >
          Go Home
        </button>

        <button
          onClick={() => {
            localStorage.clear();
            navigate("/interviews");
          }}
          className="px-6 py-3 bg-green-500 text-black rounded-lg font-semibold"
        >
          Retake Interview
        </button>

      </div>
    </div>
  );
}