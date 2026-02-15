import { Routes, Route } from "react-router-dom";
import Chat from "./pages/Chat";
import History from "./pages/History";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Chat />} />
      <Route path="/history" element={<History />} />
    </Routes>
  );
}
