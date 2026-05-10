import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState<any[]>([]);
  const [issues, setIssues] = useState<any[]>([]);
  const [replyText, setReplyText] = useState("");

  const [form, setForm] = useState({
    role: "",
    question: "",
    answer: "",
    keywords: "",
    difficulty: "easy",
  });

  /* ---------------- AUTH CHECK ---------------- */
  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "admin") {
      navigate("/");
    }
  }, []);

  /* ---------------- FETCH QUESTIONS ---------------- */
  const fetchQuestions = async () => {
    try {
      const res = await fetch("http://localhost:5000/questions");
      const data = await res.json();

      if (Array.isArray(data)) {
        setQuestions(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  /* ---------------- FETCH ISSUES ---------------- */
  const fetchIssues = async () => {
    try {
      const res = await fetch("http://localhost:5000/support");
      const data = await res.json();
      setIssues(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchQuestions();
    fetchIssues();
  }, []);

  /* ---------------- ADD QUESTION ---------------- */
  const addQuestion = async () => {
    const token = localStorage.getItem("token");

    if (!form.role || !form.question || !form.answer) {
      alert("Fill all required fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          keywords: form.keywords
            .split(",")
            .map((k) => k.trim().toLowerCase()),
        }),
      });

      const data = await res.json();

      if (data.error) {
        alert(data.error);
        return;
      }

      fetchQuestions();

      setForm({
        role: "",
        question: "",
        answer: "",
        keywords: "",
        difficulty: "easy",
      });

    } catch {
      alert("Failed to add question");
    }
  };

  /* ---------------- DELETE QUESTION ---------------- */
  const deleteQuestion = async (id: string) => {
    const token = localStorage.getItem("token");

    try {
      await fetch(`http://localhost:5000/questions/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchQuestions();
    } catch {
      alert("Delete failed");
    }
  };

  /* ---------------- UPDATE STATUS ---------------- */
  const updateStatus = async (id: string, status: string) => {
    await fetch(`http://localhost:5000/support/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    fetchIssues();
  };

  /* ---------------- SEND REPLY ---------------- */
  const sendReply = async (id: string) => {
    if (!replyText) {
      alert("Write reply first");
      return;
    }

    await fetch(`http://localhost:5000/support/${id}/reply`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reply: replyText }),
    });

    setReplyText("");
    fetchIssues();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white p-10">

      <h1 className="text-3xl text-cyan-400 mb-8 text-center">
        👑 Admin Dashboard
      </h1>

      {/* ADD QUESTION */}
      <div className="bg-black/40 p-6 rounded-xl mb-10 max-w-xl mx-auto">

        <h2 className="text-xl mb-4">Add Question</h2>

        <input
          placeholder="Role"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="w-full mb-3 p-3 bg-gray-800 rounded"
        />

        <input
          placeholder="Question"
          value={form.question}
          onChange={(e) => setForm({ ...form, question: e.target.value })}
          className="w-full mb-3 p-3 bg-gray-800 rounded"
        />

        <textarea
          placeholder="Correct Answer"
          value={form.answer}
          onChange={(e) => setForm({ ...form, answer: e.target.value })}
          className="w-full mb-3 p-3 bg-gray-800 rounded"
        />

        <input
          placeholder="Keywords (comma separated)"
          value={form.keywords}
          onChange={(e) => setForm({ ...form, keywords: e.target.value })}
          className="w-full mb-3 p-3 bg-gray-800 rounded"
        />

        <button
          onClick={addQuestion}
          className="bg-cyan-500 px-6 py-2 rounded text-black w-full"
        >
          Add Question
        </button>

      </div>

      {/* QUESTIONS */}
      <div className="max-w-3xl mx-auto mb-10">
        <h2 className="text-xl mb-4">All Questions</h2>

        {questions.map((q) => (
          <div key={q._id} className="bg-gray-900 p-4 mb-3 rounded flex justify-between">
            <div>
              <p>{q.question}</p>
              <p className="text-sm text-gray-400">{q.role}</p>
            </div>

            <button
              onClick={() => deleteQuestion(q._id)}
              className="text-red-400"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* SUPPORT SYSTEM */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-xl mb-4">User Support</h2>

        {issues.map((i) => (
          <div key={i._id} className="bg-gray-900 p-4 mb-4 rounded">

            <p><b>{i.name}</b> ({i.email})</p>
            <p>{i.issue}</p>

            <p className={i.status === "resolved" ? "text-green-400" : "text-yellow-400"}>
              {i.status}
            </p>

            <textarea
              placeholder="Reply..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="w-full bg-gray-800 mt-2 p-2"
            />

            <button
              onClick={() => sendReply(i._id)}
              className="bg-green-500 px-3 py-1 mt-2 mr-2"
            >
              Reply
            </button>

            <button
              onClick={() => updateStatus(i._id, "resolved")}
              className="bg-cyan-500 px-3 py-1 mt-2"
            >
              Resolve
            </button>

            {i.reply && (
              <p className="text-green-300 mt-2">Reply: {i.reply}</p>
            )}

          </div>
        ))}
      </div>

    </div>
  );
}