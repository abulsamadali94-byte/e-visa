import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import DocumentPage from "./pages/DocumentPage.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:numberOfVisa" element={<DocumentPage />} />
      </Routes>
    </div>
  );
}
