export default function ChatMessage({ msg }) {
  return (
    <div className={`chat-message ${msg.sender === "ai" ? "ai" : ""}`}>
      <strong>
        {msg.sender === "ai" ? <span>Soul AI</span> : "You"}
      </strong>
      <p>{msg.text}</p>

      {msg.sender === "ai" && (
        <div className="thumbs">
          👍 👎
        </div>
      )}
    </div>
  );
}
