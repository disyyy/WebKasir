// client/src/components/Dashboard.js
// Layout utama setelah login: sidebar navigasi + konten per tab.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { clearSession, errorMessage } from '../api';
import PosView from './PosView';
import MenuView from './MenuView';
import OrdersView from './OrdersView';
import ReportView from './ReportView';

const TABS = [
    { id: 'pos', label: 'Kasir', icon: '🧾' },
    { id: 'orders', label: 'Pesanan', icon: '📋' },
    { id: 'menu', label: 'Kelola Menu', icon: '☕' },
    { id: 'report', label: 'Laporan', icon: '📊' },
];

const Dashboard = () => {
    const navigate = useNavigate();
    const [tab, setTab] = useState('pos');
    const [menu, setMenu] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [toast, setToast] = useState(null);

    const username = localStorage.getItem('username') || 'Kasir';
    const userRole = localStorage.getItem('userRole') || 'kasir';

    const toastTimer = useRef(null);
    const notify = useCallback((text, type = 'success') => {
        // Hentikan timer notifikasi sebelumnya agar tidak menutup notifikasi baru lebih cepat.
        clearTimeout(toastTimer.current);
        setToast({ text, type });
        toastTimer.current = setTimeout(() => setToast(null), 2800);
    }, []);
    useEffect(() => () => clearTimeout(toastTimer.current), []);

    const loadMenu = useCallback(async () => {
        const { data } = await api.get('/menu');
        setMenu(data);
    }, []);

    const loadOrders = useCallback(async () => {
        const { data } = await api.get('/orders');
        setOrders(data);
    }, []);

    useEffect(() => {
        Promise.all([loadMenu(), loadOrders()])
            .catch((err) => setError(errorMessage(err, 'Gagal memuat data. Pastikan server berjalan.')))
            .finally(() => setLoading(false));
    }, [loadMenu, loadOrders]);

    const handleLogout = () => {
        clearSession();
        navigate('/');
    };

    const pendingCount = orders.filter((o) => o.orderStatus === 'pending').length;
    const shared = { menu, orders, loadMenu, loadOrders, notify };

    return (
        <div className="min-h-screen w-full flex flex-col md:flex-row bg-stone-100 text-stone-800">
            {/* Sidebar */}
            <aside className="md:w-60 bg-stone-900 text-stone-100 flex md:flex-col">
                <div className="px-5 py-5 hidden md:block">
                    <div className="text-xl font-extrabold tracking-tight">
                        ☕ Web<span className="text-amber-400">Kasir</span>
                    </div>
                    <div className="text-xs text-stone-400 mt-1">Cafe Point of Sale</div>
                </div>
                <nav className="flex md:flex-col flex-1 md:px-3 gap-1 overflow-x-auto">
                    {TABS.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => setTab(t.id)}
                            className={`flex items-center gap-3 px-4 py-3 md:rounded-lg text-sm font-medium whitespace-nowrap transition ${
                                tab === t.id ? 'bg-amber-500 text-stone-900' : 'text-stone-300 hover:bg-stone-800'
                            }`}
                        >
                            <span>{t.icon}</span>
                            {t.label}
                            {t.id === 'orders' && pendingCount > 0 && (
                                <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-0.5">{pendingCount}</span>
                            )}
                        </button>
                    ))}
                </nav>
                <div className="hidden md:block p-4 border-t border-stone-800">
                    <div className="text-sm font-semibold">{username}</div>
                    <div className="text-xs text-stone-400 capitalize mb-3">{userRole}</div>
                    <button
                        onClick={handleLogout}
                        className="w-full text-sm bg-stone-800 hover:bg-red-600 rounded-lg py-2 transition"
                    >
                        Logout
                    </button>
                </div>
            </aside>

            {/* Konten */}
            <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                <div className="md:hidden flex justify-between items-center mb-4">
                    <span className="font-bold">Halo, {username}</span>
                    <button onClick={handleLogout} className="text-sm text-red-600 font-semibold">Logout</button>
                </div>

                {error && <div className="mb-4 rounded-lg bg-red-100 text-red-700 px-4 py-3">{error}</div>}

                {loading ? (
                    <div className="text-stone-500">Memuat data...</div>
                ) : (
                    <>
                        {tab === 'pos' && <PosView {...shared} />}
                        {tab === 'orders' && <OrdersView {...shared} />}
                        {tab === 'menu' && <MenuView {...shared} />}
                        {tab === 'report' && <ReportView {...shared} />}
                    </>
                )}
            </main>

            {toast && (
                <div
                    role="status"
                    className={`fixed bottom-6 right-6 px-5 py-3 rounded-xl shadow-lg text-white font-medium ${
                        toast.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'
                    }`}
                >
                    {toast.text}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
