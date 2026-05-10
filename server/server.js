const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = "super_secret_key";

/* ---------------- DB CONNECT ---------------- */
mongoose.connect("mongodb://127.0.0.1:27017/ai-interview")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* ---------------- MODELS ---------------- */
const User = mongoose.model("User", {
  name: String,
  email: String,
  password: String,
  role: { type: String, default: "user" }
});

const Question = mongoose.model("Question", {
  role: String,
  question: String,
  answer: String,
  keywords: [String],
  difficulty: String
});

/* ---------------- AUTH ---------------- */
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) return res.status(401).json({ error: "No token" });

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

/* ---------------- SIGNUP ---------------- */
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const exist = await User.findOne({ email });
  if (exist) return res.status(400).json({ error: "User exists" });

  const hashed = await bcrypt.hash(password, 10);

  await User.create({
    name,
    email,
    password: hashed,
  });

  res.json({ message: "Signup successful" });
});

/* ---------------- LOGIN ---------------- */
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ error: "Wrong password" });

  const token = jwt.sign(
    { userId: user._id, role: user.role },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    token,
    role: user.role
  });
});

/* ---------------- QUESTIONS ---------------- */
app.get("/questions", async (req, res) => {
  res.json(await Question.find());
});

/* ---------------- START INTERVIEW ---------------- */
app.post("/start-interview", authMiddleware, async (req, res) => {
  const questions = await Question.find({ role: req.body.role });

  if (!questions.length) {
    return res.status(400).json({ error: "No questions found" });
  }

  const shuffled = questions.sort(() => 0.5 - Math.random());

  res.json(shuffled.slice(0, 5));
});

/* ---------------- SERVER ---------------- */
app.listen(5000, () =>
  console.log("🚀 Server running on http://localhost:5000")
);