// client/src/components/PosView.js
// Layar kasir: pilih menu -> keranjang -> simpan pesanan.
import React, { useMemo, useState } from 'react';
import api, { errorMessage } from '../api';
import { cartTotal, rupiah } from '../format';

const PosView = ({ menu, loadOrders, notify }) => {
    const [cart, setCart] = useState({}); // { menuId: quantity }
    const [category, setCategory] = useState('Semua');
    const [search, setSearch] = useState('');
    const [saving, setSaving] = useState(false);

    const categories = useMemo(() => ['Semua', ...new Set(menu.map((m) => m.category))], [menu]);

    const visible = menu.filter(
        (m) =>
            (category === 'Semua' || m.category === category) &&
            m.name.toLowerCase().includes(search.toLowerCase())
    );

    const cartItems = Object.entries(cart)
        .map(([id, qty]) => ({ item: menu.find((m) => m._id === id), qty }))
        .filter((c) => c.item);
    const total = cartTotal(cartItems);

    const changeQty = (id, delta) =>
        setCart((prev) => {
            const qty = (prev[id] || 0) + delta;
            const next = { ...prev };
            if (qty <= 0) delete next[id];
            else next[id] = qty;
            return next;
        });

    const checkout = async () => {
        setSaving(true);
        try {
            const items = cartItems.map((c) => ({ menuItem: c.item._id, quantity: c.qty }));
            const { data } = await api.post('/orders', { items });
            notify(`Pesanan tersimpan · ${rupiah(data.totalAmount)}`);
            setCart({});
            await loadOrders();
        } catch (err) {
            notify(errorMessage(err), 'error');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="grid lg:grid-cols-[1fr_340px] gap-6">
            <section>
                <h1 className="text-2xl font-bold mb-4">Kasir</h1>
                <div className="flex flex-wrap gap-2 mb-4">
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari menu..."
                        className="flex-1 min-w-[180px] border border-stone-300 rounded-lg px-4 py-2 focus:outline-none focus:border-amber-500"
                    />
                    {categories.map((c) => (
                        <button
                            key={c}
                            onClick={() => setCategory(c)}
                            className={`px-4 py-2 rounded-full text-sm border transition ${
                                category === c
                                    ? 'bg-stone-900 text-white border-stone-900'
                                    : 'bg-white border-stone-300 hover:border-stone-500'
                            }`}
                        >
                            {c}
                        </button>
                    ))}
                </div>

                {visible.length === 0 ? (
                    <p className="text-stone-500">Belum ada menu. Tambahkan di tab Kelola Menu.</p>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
                        {visible.map((m) => (
                            <button
                                key={m._id}
                                disabled={!m.isAvailable}
                                onClick={() => changeQty(m._id, 1)}
                                className="relative text-left bg-white rounded-xl p-4 shadow-sm border border-stone-200 hover:border-amber-500 hover:shadow-md transition disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <div className="text-xs text-stone-500 mb-1">{m.category}</div>
                                <div className="font-semibold leading-snug">{m.name}</div>
                                <div className="mt-2 text-amber-700 font-bold">{rupiah(m.price)}</div>
                                {!m.isAvailable && <div className="text-xs text-red-600 mt-1">Habis</div>}
                                {cart[m._id] && (
                                    <span className="absolute top-2 right-2 bg-amber-500 text-stone-900 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                                        {cart[m._id]}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                )}
            </section>

            <aside className="bg-white rounded-2xl shadow-sm border border-stone-200 p-5 h-fit lg:sticky lg:top-8">
                <h2 className="font-bold text-lg mb-4">Pesanan Saat Ini</h2>
                {cartItems.length === 0 ? (
                    <p className="text-stone-500 text-sm py-8 text-center">Klik menu untuk menambahkan.</p>
                ) : (
                    <ul className="divide-y divide-stone-100 mb-4">
                        {cartItems.map(({ item, qty }) => (
                            <li key={item._id} className="py-3 flex items-center gap-3">
                                <div className="flex-1">
                                    <div className="text-sm font-medium">{item.name}</div>
                                    <div className="text-xs text-stone-500">{rupiah(item.price)}</div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => changeQty(item._id, -1)} aria-label={`Kurangi ${item.name}`}
                                        className="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 font-bold">−</button>
                                    <span className="w-5 text-center text-sm font-semibold">{qty}</span>
                                    <button onClick={() => changeQty(item._id, 1)} aria-label={`Tambah ${item.name}`}
                                        className="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 font-bold">+</button>
                                </div>
                                <div className="w-24 text-right text-sm font-semibold">{rupiah(item.price * qty)}</div>
                            </li>
                        ))}
                    </ul>
                )}
                <div className="flex justify-between items-center border-t border-stone-200 pt-4 mb-4">
                    <span className="text-stone-600">Total</span>
                    <span className="text-2xl font-extrabold">{rupiah(total)}</span>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setCart({})}
                        disabled={cartItems.length === 0 || saving}
                        className="px-4 py-3 rounded-lg border border-stone-300 text-sm hover:bg-stone-50 disabled:opacity-40"
                    >
                        Batal
                    </button>
                    <button
                        onClick={checkout}
                        disabled={cartItems.length === 0 || saving}
                        className="flex-1 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold disabled:opacity-40"
                    >
                        {saving ? 'Menyimpan...' : 'Simpan Pesanan'}
                    </button>
                </div>
            </aside>
        </div>
    );
};

export default PosView;
