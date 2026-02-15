import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function Feedback() {
  const conversations =
    JSON.parse(localStorage.getItem("conversations")) || [];
  const [filter, setFilter] = useState(0);

  const filtered = filter
    ? conversations.filter((c) => c.rating === filter)
    : conversations;

  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <h1>All Feedback</h1>

        <select onChange={(e) => setFilter(Number(e.target.value))}>
          <option value={0}>All Ratings</option>
          {[1, 2, 3, 4, 5].map((r) => (
            <option key={r} value={r}>
              {r} Stars
            </option>
          ))}
        </select>

        {filtered.map((conv, i) => (
          <div key={i} className="message">
            <p>Rating: {conv.rating}</p>
            <p>{conv.subjective}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
