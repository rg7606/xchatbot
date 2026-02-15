import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <h2>Bot AI</h2>
      <button onClick={() => navigate("/")}>New Chat</button>
      <button onClick={() => navigate("/history")}>
        Past Conversations
      </button>
    </div>
  );
}
