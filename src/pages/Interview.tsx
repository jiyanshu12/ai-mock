import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Interview() {
  const navigate = useNavigate();

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<any>(null);

  const [questions, setQuestions] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);

  const [answers, setAnswers] = useState<any[]>([]);
  const [scores, setScores] = useState<number[]>([]);

  const [time, setTime] = useState(60);

  /* ---------------- LOAD QUESTIONS ---------------- */
  useEffect(() => {
    const stored = localStorage.getItem("questions");

    if (!stored) {
      alert("No interview found!");
      navigate("/interviews");
      return;
    }

    setQuestions(JSON.parse(stored));
  }, []);

  /* ---------------- TIMER ---------------- */
  useEffect(() => {
    if (!questions.length) return;

    if (time === 0) {
      handleSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [time, questions]);

  /* ---------------- SPEECH SETUP ---------------- */
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.lang = "en-US";
    recognition.interimResults = true;

    recognition.onresult = (event: any) => {
      let finalText = "";

      for (let i = 0; i < event.results.length; i++) {
        finalText += event.results[i][0].transcript + " ";
      }

      setText(finalText);
    };

    recognition.onerror = (event: any) => {
      console.error("Mic error:", event.error);
    };

    recognitionRef.current = recognition;
  }, []);

  /* ---------------- START ---------------- */
  const handleStart = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      recognitionRef.current.start();
      setListening(true);
    } catch {
      alert("Camera/Mic permission denied");
    }
  };

  /* ---------------- STOP ---------------- */
  const handleStop = () => {
    recognitionRef.current?.stop();
    setListening(false);

    streamRef.current?.getTracks().forEach((t) => t.stop());
  };

  /* ---------------- CLEAR ---------------- */
  const handleClear = () => setText("");

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async () => {
    if (!text.trim()) {
      alert("Please answer first!");
      return;
    }

    try {
      setLoading(true);

      const currentQuestion = questions[current];

      const res = await fetch("http://127.0.0.1:5001/evaluate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: currentQuestion.question,
          answer: text,
        }),
      });

      if (!res.ok) throw new Error("API failed");

      const data = await res.json();

      const updatedAnswers = [
        ...answers,
        {
          question: currentQuestion.question,
          answer: text,
          feedback: data.feedback || "",
          score: data.score || 0,
        },
      ];

      const updatedScores = [...scores, data.score || 0];

      setAnswers(updatedAnswers);
      setScores(updatedScores);

      handleStop();
      setText("");
      setTime(60);

      if (current + 1 < questions.length) {
        setCurrent(current + 1);
      } else {
        const total = updatedScores.reduce((a, b) => a + b, 0);
        const avg = total / updatedScores.length;

        localStorage.setItem("final_score", avg.toFixed(2));
        localStorage.setItem("answers", JSON.stringify(updatedAnswers));

        navigate("/final-feedback");
      }
    } catch (err) {
      console.error(err);
      alert("❌ ML server not running or wrong URL");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */
  if (!questions.length) {
    return <div className="text-white p-10">No questions loaded</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white p-6 md:p-12">

      {/* Progress */}
      <div className="w-full bg-gray-800 h-2 rounded mb-6">
        <div
          className="bg-cyan-400 h-2 rounded"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Header */}
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl text-cyan-400">
          Question {current + 1} / {questions.length}
        </h1>
        <div className="text-red-400 font-bold">⏱ {time}s</div>
      </div>

      {/* Question */}
      <motion.p key={current} className="mb-6 text-lg">
        {questions[current]?.question}
      </motion.p>

      <div className="grid md:grid-cols-3 gap-8">

        {/* LEFT */}
        <div className="md:col-span-2">

          <div className="bg-black/40 border p-6 h-[250px] rounded">
            {text || "Start speaking..."}
          </div>

          <div className="flex gap-4 mt-6 flex-wrap">

            <button
              onClick={handleStart}
              className="bg-cyan-500 px-5 py-2 text-black rounded"
            >
              🎤 Start Speaking
            </button>

            <button
              onClick={handleStop}
              className="bg-red-500 px-5 py-2 rounded"
            >
              ⛔ Stop
            </button>

            <button
              onClick={handleClear}
              className="bg-gray-700 px-5 py-2 rounded"
            >
              Clear
            </button>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-green-500 px-5 py-2 text-black rounded"
            >
              {loading ? "Submitting..." : "Submit & Next"}
            </button>

          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-black/40 border p-4 rounded">
          <video ref={videoRef} autoPlay className="w-full h-[200px]" />
          {listening && <p className="text-green-400 mt-2">🎤 Listening...</p>}
        </div>

      </div>
    </div>
  );
}