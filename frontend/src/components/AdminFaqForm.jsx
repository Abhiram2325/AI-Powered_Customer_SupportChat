// frontend/src/components/AdminFaqForm.jsx
import React, { useState } from "react";
import { adminStore } from "../stores/AdminStore";

const AdminFaqForm = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // important!

    if (!question.trim() || !answer.trim()) {
      alert("Question and Answer are required");
      return;
    }

    // ✅ This is what actually sends the POST request
    adminStore.addFaq(question, answer, tags);

    // Clear inputs
    setQuestion("");
    setAnswer("");
    setTags("");
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <label>
        Question
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g., What is your refund policy?"
        />
      </label>

      <label>
        Answer
        <textarea
          rows={3}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Explain the answer clearly..."
        />
      </label>

      <label>
        Tags (comma-separated)
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="refund, payment, shipping"
        />
      </label>

      {/* type="submit" is important so onSubmit fires */}
      <button type="submit">Save FAQ</button>
    </form>
  );
};

export default AdminFaqForm;
