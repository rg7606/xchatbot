export default function SuggestionCard({ text, onClick }) {
  return (
    <div
      className="suggestion-card"
      onClick={() => onClick(text)}
      style={{ cursor: "pointer" }}
    >
      <strong>{text}</strong>
      <p>Get immediate AI generated response</p>
    </div>
  );
}
