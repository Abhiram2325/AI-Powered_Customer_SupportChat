import React, { useState } from "react";
import ChatWindow from "./components/ChatWindow.jsx";
import AdminPanel from "./components/AdminPanel.jsx";

function App() {
  const [tab, setTab] = useState("chat");

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>AI-Powered Customer Support Chat</h1>
        <div className="tabs">
          <button
            className={tab === "chat" ? "active" : ""}
            onClick={() => setTab("chat")}
          >
            User Chat
          </button>
          <button
            className={tab === "admin" ? "active" : ""}
            onClick={() => setTab("admin")}
          >
            Admin Panel
          </button>
        </div>
      </header>

      <main className="app-main">
        {tab === "chat" ? <ChatWindow /> : <AdminPanel />}
      </main>
    </div>
  );
}

export default App;
