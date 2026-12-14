import { Route, Routes, Navigate, useParams } from 'react-router-dom';
import CheckPage from './pages/CheckPage.jsx';
import ResultPage from './pages/ResultPage.jsx';

function VerifyRedirect() {
  const { serial } = useParams();
  return <Navigate to={`/result/${encodeURIComponent(serial || '')}`} replace />;
}

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<CheckPage />} />
        <Route path="/result/:serial" element={<ResultPage />} />
        <Route path="/verify/:serial" element={<ResultPage />} />
        <Route path="/vrify/:serial" element={<ResultPage />} />
        <Route path="/verify" element={<CheckPage />} />
        <Route path="*" element={<CheckPage />} />
      </Routes>
    </div>
  );
}
