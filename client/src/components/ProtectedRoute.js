// client/src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    // 1. Cek apakah token ada di Local Storage
    const token = localStorage.getItem('token');

    if (!token) {
        // 2. Jika token tidak ada, arahkan pengguna ke halaman Login (/)
        // Menggunakan <Navigate> adalah cara React Router v6 untuk redirect
        return <Navigate to="/" replace />;
    }

    // 3. Jika token ada, tampilkan komponen anak (children), yaitu Dashboard
    return children;
};

export default ProtectedRoute;