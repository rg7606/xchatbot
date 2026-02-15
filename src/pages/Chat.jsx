import { useState } from "react";
import Sidebar from "../components/Sidebar";
import SuggestionCard from "../components/SuggestionCard";
import ChatMessage from "../components/ChatMessage";
import { predefinedQA } from "../data";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    const aiText =
      predefinedQA[input] || "Sorry, Did not understand your query!";
    const aiMsg = { sender: "ai", text: aiText };

    setMessages([...messages, userMsg, aiMsg]);
    setInput("");
  };


  const handleSave = () => {
  if (messages.length === 0) return;

  const existing =
    JSON.parse(localStorage.getItem("conversations")) || [];

  localStorage.setItem(
    "conversations",
    JSON.stringify([...existing, messages])
  );

  alert("Conversation Saved!");
};


  return (
    <div className="app">
      <Sidebar />

      <div className="main">
        {messages.length === 0 ? (
          <div className="center-section">
            <h1>How Can I Help You Today?</h1>
            <div style={{ fontSize: "60px" }}>🤖</div>

            <div className="suggestions">
              {Object.keys(predefinedQA).map((q, i) => (
                <SuggestionCard
                  key={i}
                  text={q}
                  onClick={(text) => {
                    const userMsg = { sender: "user", text };
                    const aiText =
                      predefinedQA[text] ||
                      "Sorry, Did not understand your query!";
                    const aiMsg = { sender: "ai", text: aiText };

                    setMessages([userMsg, aiMsg]);
                  }}
                />
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg, i) => (
              <ChatMessage key={i} msg={msg} />
            ))}
          </>
        )}

        <form className="chat-input" onSubmit={handleSubmit}>
          <input
            placeholder="Message Bot AI…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="ask-btn">
            Ask
          </button>
          <button
  type="button"
  className="save-btn"
  onClick={handleSave}
>
  Save
</button>

        </form>
      </div>
    </div>
  );
}
