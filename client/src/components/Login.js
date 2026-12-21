import React, { useState } from 'react';
import api, { errorMessage } from '../api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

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
            const response = await api.post('/auth/login', {
                username,
                password,
            });

            // Jika Backend merespons 200/sukses
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('userRole', response.data.role || 'kasir');
                localStorage.setItem('username', response.data.username || username);

               navigate('/dashboard');
            } else {
                setError('Respons API tidak valid.');
            }

        } catch (err) {
            // Menangani error dari Backend (misalnya, kredensial salah)
            setError(errorMessage(err));
        } finally {
            setLoading(false);
        }
    };

   return (
        <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
            <div className="text-center mb-6">
                <div className="text-3xl font-extrabold text-stone-900">☕ Web<span className="text-amber-500">Kasir</span></div>
                <p className="text-sm text-stone-500 mt-1">Masuk untuk mulai mencatat pesanan</p>
            </div>
            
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
                        className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-amber-500"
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
                        className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline focus:border-amber-500"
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
                        className="w-full bg-stone-900 hover:bg-stone-700 text-white font-bold py-3 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-150 disabled:opacity-50"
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