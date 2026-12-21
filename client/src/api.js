// client/src/api.js
// Satu instance axios untuk semua request: base URL dari env, token otomatis.
import axios from 'axios';

const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers['x-auth-token'] = token;
    return config;
});

// Token kedaluwarsa / tidak valid -> keluar dan kembali ke halaman login.
api.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401 && localStorage.getItem('token')) {
            clearSession();
            window.location.assign('/');
        }
        return Promise.reject(err);
    }
);

export const clearSession = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('username');
};

export const errorMessage = (err, fallback = 'Terjadi kesalahan jaringan atau server.') =>
    err?.response?.data?.msg || fallback;

export { rupiah } from './format';

export default api;
