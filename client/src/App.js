// client/src/App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    // Membungkus aplikasi dengan Router
    <Router>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <Routes>
          {/* Rute untuk halaman Login */}
          <Route path="/" element={<Login />} />
          
          {/* Rute untuk halaman Dashboard (setelah login) */}
          <Route path="/dashboard" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;