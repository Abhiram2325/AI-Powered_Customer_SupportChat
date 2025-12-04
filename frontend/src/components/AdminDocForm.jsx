import React, { useState } from "react";
import { adminStore } from "../stores/AdminStore";

const AdminDocForm = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    adminStore.addDoc(title, content);
    setTitle("");
    setContent("");
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <label>
        Document Title
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="e.g., Shipping Policy v1.0"
        />
      </label>

      <label>
        Content
        <textarea
          rows={6}
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Paste policy / internal document content here..."
        />
      </label>

      <button type="submit">Save Document</button>
    </form>
  );
};

export default AdminDocForm;
