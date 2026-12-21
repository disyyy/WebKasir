import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const API_URL = 'http://localhost:5000/api/auth/login';

    React.useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // Jika token ada, alihkan langsung ke dashboard
            navigate('/dashboard', { replace: true });
        }
    }, [navigate]); // navigate sebagai dependency

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Mengirim data login ke API Backend
            const response = await axios.post(API_URL, {
                username,
                password,
            });

            // Jika Backend merespons 200/sukses
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('userRole', response.data.role);

               navigate('/dashboard');
            } else {
                setError('Respons API tidak valid.');
            }

        } catch (err) {
            // Menangani error dari Backend (misalnya, kredensial salah)
            if (err.response && err.response.data && err.response.data.msg) {
                setError(err.response.data.msg);
            } else {
                setError('Terjadi kesalahan jaringan atau server.');
            }
        } finally {
            setLoading(false);
        }
    };

   return (
        <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Login Admin</h2>
            
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
                    <span className="block sm:inline">{error}</span>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                        Username
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-blue-500"
                        id="username"
                        type="text"
                        placeholder="Masukkan Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        disabled={loading}
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                        Password
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline focus:border-blue-500"
                        id="password"
                        type="password"
                        placeholder="********"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={loading}
                    />
                </div>
                <div className="flex items-center justify-center">
                    <button
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded focus:outline-none focus:shadow-outline transition duration-150 disabled:opacity-50"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Memproses...' : 'Masuk'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Login;