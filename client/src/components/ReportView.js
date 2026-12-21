// client/src/components/ReportView.js
// Ringkasan penjualan dari pesanan yang selesai: hari ini, 7 hari, menu terlaris.
import React, { useMemo } from 'react';
import { rupiah } from '../api';

const dayKey = (d) => new Date(d).toLocaleDateString('en-CA'); // YYYY-MM-DD (zona waktu lokal)

const ReportView = ({ orders }) => {
    const report = useMemo(() => {
        const done = orders.filter((o) => o.orderStatus === 'completed');
        const today = dayKey(new Date());
        const todayOrders = done.filter((o) => dayKey(o.createdAt) === today);
        const revenueToday = todayOrders.reduce((s, o) => s + o.totalAmount, 0);
        const revenueAll = done.reduce((s, o) => s + o.totalAmount, 0);

        const days = [...Array(7)].map((_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - (6 - i));
            const key = dayKey(d);
            return {
                key,
                label: d.toLocaleDateString('id-ID', { weekday: 'short' }),
                total: done.filter((o) => dayKey(o.createdAt) === key).reduce((s, o) => s + o.totalAmount, 0),
            };
        });

        const counts = {};
        done.forEach((o) =>
            o.items.forEach((it) => {
                if (!it.menuItem) return;
                const k = it.menuItem.name;
                counts[k] = counts[k] || { name: k, qty: 0, revenue: 0 };
                counts[k].qty += it.quantity;
                counts[k].revenue += it.quantity * it.menuItem.price;
            })
        );
        const top = Object.values(counts).sort((a, b) => b.qty - a.qty).slice(0, 5);

        return {
            revenueToday,
            ordersToday: todayOrders.length,
            avg: done.length ? revenueAll / done.length : 0,
            pending: orders.filter((o) => o.orderStatus === 'pending').length,
            days,
            top,
        };
    }, [orders]);

    const max = Math.max(1, ...report.days.map((d) => d.total));
    const cards = [
        ['Pendapatan hari ini', rupiah(report.revenueToday), 'bg-amber-500'],
        ['Pesanan selesai hari ini', report.ordersToday, 'bg-emerald-500'],
        ['Rata-rata per pesanan', rupiah(report.avg), 'bg-sky-500'],
        ['Menunggu diproses', report.pending, 'bg-red-500'],
    ];

    return (
        <div>
            <h1 className="text-2xl font-bold mb-1">Laporan Penjualan</h1>
            <p className="text-sm text-stone-500 mb-5">Dihitung dari pesanan berstatus <b>Selesai</b>.</p>

            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
                {cards.map(([label, value, accent]) => (
                    <div key={label} className="relative overflow-hidden bg-white rounded-xl border border-stone-200 shadow-sm p-4 pl-5">
                        <span className={`absolute left-0 top-0 bottom-0 w-1 ${accent}`} />
                        <div className="text-xs uppercase tracking-wide text-stone-500 font-semibold">{label}</div>
                        <div className="text-2xl font-extrabold mt-1">{value}</div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-[1fr_340px] gap-6">
                <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5">
                    <h2 className="font-bold mb-4">Pendapatan 7 hari terakhir</h2>
                    <div className="flex items-end gap-3 h-48">
                        {report.days.map((d) => (
                            <div key={d.key} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                                <div className="text-[10px] text-stone-500">{d.total ? rupiah(d.total).replace('Rp', '') : ''}</div>
                                <div className="w-full rounded-t-md bg-amber-500" style={{ height: `${(d.total / max) * 100}%`, minHeight: 3 }}
                                    title={`${d.key}: ${rupiah(d.total)}`} />
                                <div className="text-xs text-stone-600">{d.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5">
                    <h2 className="font-bold mb-4">Menu terlaris</h2>
                    {report.top.length === 0 ? (
                        <p className="text-sm text-stone-500">Belum ada pesanan selesai.</p>
                    ) : (
                        <ol className="space-y-3">
                            {report.top.map((t, i) => (
                                <li key={t.name} className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-xs flex items-center justify-center">{i + 1}</span>
                                    <span className="flex-1 text-sm font-medium">{t.name}</span>
                                    <span className="text-sm text-stone-500">{t.qty} terjual</span>
                                </li>
                            ))}
                        </ol>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ReportView;
