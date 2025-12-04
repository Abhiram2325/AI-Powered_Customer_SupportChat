import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import { chatStore } from "../stores/ChatStore";
import FaqList from "./FaqList.jsx";

const ChatWindow = observer(() => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    chatStore.sendMessage(text);
    setInput("");
  };

  const handleKeyDown = e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-container">
      <button onClick={() => chatStore.toggleFaqs()}>
        {chatStore.showFaqs ? "Hide FAQs" : "Show FAQs"}
      </button>
      {chatStore.showFaqs && <FaqList />}
      <div className="chat-messages">
        {chatStore.messages.map((m, idx) => (
          <div
            key={idx}
            className={`bubble-row ${
              m.role === "user" ? "user-row" : "assistant-row"
            }`}
          >
            <div
              className={`bubble ${
                m.role === "user" ? "user-bubble" : "assistant-bubble"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {chatStore.loading && (
          <div className="bubble-row assistant-row">
            <div className="bubble assistant-bubble">Thinking...</div>
          </div>
        )}
      </div>

      <div className="chat-input-bar">
        <textarea
          rows={2}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask your question about product, policy, etc..."
        />
        <button onClick={handleSend} disabled={chatStore.loading}>
          Send
        </button>
      </div>
    </div>
  );
});

export default ChatWindow;
