import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl text-center bg-black/40 backdrop-blur-md border border-cyan-500/20 rounded-2xl p-10 shadow-[0_0_30px_#00F5FF]"
      >

        {/* TITLE */}
        <h1 className="text-4xl font-bold text-cyan-400 mb-6">
          About CodeGenius
        </h1>

        {/* DESCRIPTION */}
        <p className="text-gray-300 leading-relaxed text-lg">
          CodeGenius is an AI-Based Smart Interview Preparation Platform designed
          to help students and job seekers improve their interview skills using
          real-time practice sessions.
        </p>

        <p className="text-gray-400 mt-4 leading-relaxed">
          The platform uses voice recognition, camera monitoring, and machine
          learning models to evaluate answers and provide intelligent feedback.
          It simulates real interview environments to boost confidence, technical
          skills, and communication ability.
        </p>

        {/* FEATURES */}
        <div className="mt-8 space-y-3 text-gray-300">
          <p>🎤 Voice-based Answer Input</p>
          <p>📷 Real-time Camera Monitoring</p>
          <p>🧠 AI/ML-based Answer Evaluation</p>
          <p>📊 Instant Feedback & Scoring</p>
        </div>

      </motion.div>

    </div>
  );
}