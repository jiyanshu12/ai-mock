from flask import Flask, request, jsonify
from flask_cors import CORS
import re

app = Flask(__name__)
CORS(app)

# ✅ DATASET (you can expand this later)
answers_db = {
    "What is middleware?": "Middleware is a function that processes requests and responses in a server.",
    "Explain REST API": "REST API is an architectural style for building web services using HTTP methods.",
    "What is Node.js?": "Node.js is a runtime environment that executes JavaScript on the server side.",
    "What is JVM?": "JVM is Java Virtual Machine that runs Java bytecode.",
    "What is MongoDB?": "MongoDB is a NoSQL database that stores data in JSON-like format.",
    "What is Python?": "Python is a high level interpreted programming language known for its simplicity and readability."
}

keywords_db = {
    "What is middleware?": ["request", "response", "function"],
    "Explain REST API": ["http", "api", "get", "post"],
    "What is Node.js?": ["runtime", "javascript", "server"],
    "What is JVM?": ["java", "bytecode", "virtual"],
    "What is MongoDB?": ["nosql", "database", "json"],
    "What is Python?": ["python", "programming", "interpreted", "language"]
}

# 🔥 CLEAN TEXT
def clean_text(text):
    text = text.lower()
    text = re.sub(r'[^\w\s]', '', text)
    return text.split()

# 🔥 HYBRID SIMILARITY (BETTER)
def calculate_similarity(ans1, ans2):
    words1 = set(clean_text(ans1))
    words2 = set(clean_text(ans2))

    if not words1 or not words2:
        return 0

    intersection = words1.intersection(words2)
    
    # 🔥 hybrid score (not too strict)
    score = (2 * len(intersection)) / (len(words1) + len(words2))
    
    return score

# 🔥 NORMALIZE QUESTION
def normalize(q):
    return re.sub(r'[^\w\s]', '', q.lower()).strip()

@app.route("/evaluate", methods=["POST"])
def evaluate():
    data = request.json
    question_input = normalize(data.get("question", ""))
    answer = data.get("answer", "").strip().lower()

    # 🔥 MATCH QUESTION
    matched_question = None
    for q in answers_db:
        if normalize(q) == question_input:
            matched_question = q
            break

    if not matched_question:
        for q in answers_db:
            if question_input in normalize(q) or normalize(q) in question_input:
                matched_question = q
                break

    if not matched_question:
        return jsonify({
            "score": 0,
            "feedback": "No reference answer available"
        })

    correct_answer = answers_db[matched_question]

    # 🔥 SIMILARITY
    similarity = calculate_similarity(answer, correct_answer)

    # 🔥 KEYWORDS
    keywords = keywords_db.get(matched_question, [])
    matched_keywords = [k for k in keywords if k in answer]
    missing_keywords = [k for k in keywords if k not in answer]

    keyword_score = len(matched_keywords)

    # 🔥 SPECIAL BOOST (VERY IMPORTANT)
    if len(answer.split()) <= 5 and keyword_score >= 2:
        similarity += 0.2  # boost simple correct answers

    # 🔥 FINAL SCORE
    final_score = (similarity * 7) + (keyword_score * 0.7)
    final_score = min(final_score, 10)

    # 🔥 FEEDBACK
    feedback_parts = []

    if final_score >= 8:
        feedback_parts.append("Excellent answer. Very clear.")
    elif final_score >= 6:
        feedback_parts.append("Good answer but add more detail.")
    elif final_score >= 4:
        feedback_parts.append("Average answer. Missing key points.")
    else:
        feedback_parts.append("Weak answer. Try explaining properly.")

    if matched_keywords:
        feedback_parts.append(f"Used: {', '.join(matched_keywords)}")

    if missing_keywords:
        feedback_parts.append(f"Missing: {', '.join(missing_keywords)}")

    if len(answer.split()) < 3:
        feedback_parts.append("Answer too short.")

    feedback = ". ".join(feedback_parts)

    return jsonify({
        "score": round(final_score, 2),
        "feedback": feedback,
        "similarity": round(similarity, 2),
        "keywords_used": matched_keywords
    })


if __name__ == "__main__":
    app.run(port=5001, debug=True)