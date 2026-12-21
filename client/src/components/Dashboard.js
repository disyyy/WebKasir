// client/src/components/Dashboard.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    // 1. Hapus token dari Local Storage
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    
    // 2. Arahkan pengguna kembali ke halaman Login
    navigate('/');
  };

  // Ambil peran (role) pengguna dari localStorage untuk ditampilkan
  const userRole = localStorage.getItem('userRole') || 'Kasir';
  
  return (
    <div className="p-8 bg-white rounded-lg shadow-xl w-full max-w-4xl">
      <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold text-green-600">Dashboard Utama</h1>
          <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition duration-150"
          >
              Logout
          </button>
      </div>
      <p className="text-gray-700 mb-4">
          Selamat Datang, **{userRole}**! Ini adalah area terproteksi.
      </p>
      
      {/* Tambahkan elemen UI utama di sini, seperti navigasi ke Produk, Penjualan, dll. */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-blue-100 p-4 rounded-lg text-center">Produk</div>
          <div className="bg-yellow-100 p-4 rounded-lg text-center">Transaksi</div>
          <div className="bg-purple-100 p-4 rounded-lg text-center">Laporan</div>
      </div>
    </div>
  );
};

export default Dashboard;