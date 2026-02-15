import Sidebar from "../components/Sidebar";

export default function History() {
  const conversations =
    JSON.parse(localStorage.getItem("conversations")) || [];

  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <h1>Conversation History</h1>

        {conversations.length === 0 ? (
          <p>No past conversations found.</p>
        ) : (
          conversations.map((conv, index) => (
            <div
              key={index}
              style={{
                background: "#ffffff",
                padding: "20px",
                borderRadius: "15px",
                marginBottom: "20px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
              }}
            >
              {conv.map((msg, i) => (
                <div key={i}>
                  <strong>
                    {msg.sender === "ai" ? "Soul AI" : "You"}
                  </strong>
                  <p>{msg.text}</p>
                </div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
