// client/src/App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    // Membungkus aplikasi dengan Router
    <Router>
      <Routes>
          {/* Rute untuk halaman Login */}
          <Route path="/" element={
              <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4"><Login /></div>} />
          
          {/* Rute untuk halaman Dashboard (setelah login) */}
          <Route path="/dashboard" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;