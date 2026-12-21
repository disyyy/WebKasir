// client/src/components/OrdersView.js
// Daftar pesanan + ubah status (pending -> completed / canceled).
import React, { useState } from 'react';
import api, { errorMessage, rupiah } from '../api';

const STATUS = {
    pending: { label: 'Diproses', cls: 'bg-amber-100 text-amber-800' },
    completed: { label: 'Selesai', cls: 'bg-emerald-100 text-emerald-800' },
    canceled: { label: 'Dibatalkan', cls: 'bg-stone-200 text-stone-600' },
};
const FILTERS = [['all', 'Semua'], ['pending', 'Diproses'], ['completed', 'Selesai'], ['canceled', 'Dibatalkan']];

const formatTime = (d) =>
    new Date(d).toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

const OrdersView = ({ orders, loadOrders, notify }) => {
    const [filter, setFilter] = useState('all');
    const [busy, setBusy] = useState(null);

    const visible = filter === 'all' ? orders : orders.filter((o) => o.orderStatus === filter);

    const setStatus = async (order, orderStatus) => {
        setBusy(order._id);
        try {
            await api.put(`/orders/${order._id}`, { orderStatus });
            notify(orderStatus === 'completed' ? 'Pesanan selesai' : 'Pesanan dibatalkan');
            await loadOrders();
        } catch (err) {
            notify(errorMessage(err), 'error');
        } finally {
            setBusy(null);
        }
    };

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h1 className="text-2xl font-bold">Pesanan</h1>
                <div className="flex gap-2">
                    {FILTERS.map(([id, label]) => (
                        <button
                            key={id}
                            onClick={() => setFilter(id)}
                            className={`px-3 py-1.5 rounded-full text-sm border ${
                                filter === id ? 'bg-stone-900 text-white border-stone-900' : 'bg-white border-stone-300'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {visible.length === 0 ? (
                <p className="text-stone-500">Belum ada pesanan.</p>
            ) : (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {visible.map((o) => (
                        <div key={o._id} className="bg-white rounded-xl border border-stone-200 shadow-sm p-4 flex flex-col">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <div className="font-mono text-xs text-stone-500">#{o._id.slice(-6).toUpperCase()}</div>
                                    <div className="text-sm text-stone-600">{formatTime(o.createdAt)}</div>
                                </div>
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS[o.orderStatus].cls}`}>
                                    {STATUS[o.orderStatus].label}
                                </span>
                            </div>
                            <ul className="text-sm space-y-1 mb-3 flex-1">
                                {o.items.map((it) => (
                                    <li key={it._id} className="flex justify-between">
                                        <span>{it.quantity}× {it.menuItem?.name || <i className="text-stone-400">menu dihapus</i>}</span>
                                        {it.menuItem && <span className="text-stone-500">{rupiah(it.menuItem.price * it.quantity)}</span>}
                                    </li>
                                ))}
                            </ul>
                            <div className="flex justify-between font-bold border-t border-stone-100 pt-3">
                                <span>Total</span>
                                <span>{rupiah(o.totalAmount)}</span>
                            </div>
                            {o.orderStatus === 'pending' && (
                                <div className="flex gap-2 mt-3">
                                    <button
                                        disabled={busy === o._id}
                                        onClick={() => setStatus(o, 'canceled')}
                                        className="flex-1 py-2 rounded-lg border border-stone-300 text-sm hover:bg-stone-50 disabled:opacity-40"
                                    >
                                        Batalkan
                                    </button>
                                    <button
                                        disabled={busy === o._id}
                                        onClick={() => setStatus(o, 'completed')}
                                        className="flex-1 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold disabled:opacity-40"
                                    >
                                        Selesai
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrdersView;
