// client/src/components/MenuView.js
// Kelola menu: tambah, edit, hapus, dan tandai habis/tersedia.
import React, { useState } from 'react';
import api, { errorMessage, rupiah } from '../api';

const EMPTY = { name: '', price: '', category: '' };

const MenuView = ({ menu, loadMenu, notify }) => {
    const [form, setForm] = useState(EMPTY);
    const [editingId, setEditingId] = useState(null);
    const [saving, setSaving] = useState(false);

    const categories = [...new Set(menu.map((m) => m.category))];

    const startEdit = (m) => {
        setEditingId(m._id);
        setForm({ name: m.name, price: String(m.price), category: m.category });
    };

    const reset = () => {
        setEditingId(null);
        setForm(EMPTY);
    };

    const submit = async (e) => {
        e.preventDefault();
        const payload = { name: form.name.trim(), price: Number(form.price), category: form.category.trim() };
        if (!payload.name || !payload.category || !(payload.price > 0)) {
            notify('Nama, kategori, dan harga (> 0) wajib diisi', 'error');
            return;
        }
        setSaving(true);
        try {
            if (editingId) await api.put(`/menu/${editingId}`, payload);
            else await api.post('/menu', payload);
            notify(editingId ? 'Menu diperbarui' : 'Menu ditambahkan');
            reset();
            await loadMenu();
        } catch (err) {
            notify(errorMessage(err), 'error');
        } finally {
            setSaving(false);
        }
    };

    const toggle = async (m) => {
        try {
            await api.put(`/menu/${m._id}`, { isAvailable: !m.isAvailable });
            await loadMenu();
        } catch (err) {
            notify(errorMessage(err), 'error');
        }
    };

    const remove = async (m) => {
        if (!window.confirm(`Hapus "${m.name}" dari menu?`)) return;
        try {
            await api.delete(`/menu/${m._id}`);
            notify('Menu dihapus');
            if (editingId === m._id) reset();
            await loadMenu();
        } catch (err) {
            notify(errorMessage(err), 'error');
        }
    };

    const input = 'w-full border border-stone-300 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500';

    return (
        <div className="grid lg:grid-cols-[320px_1fr] gap-6">
            <form onSubmit={submit} className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5 h-fit">
                <h2 className="font-bold text-lg mb-4">{editingId ? 'Edit Menu' : 'Tambah Menu'}</h2>
                <label className="block text-sm font-medium mb-1" htmlFor="m-name">Nama</label>
                <input id="m-name" className={`${input} mb-3`} value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Kopi Susu Gula Aren" />
                <label className="block text-sm font-medium mb-1" htmlFor="m-price">Harga (Rp)</label>
                <input id="m-price" type="number" min="0" step="500" className={`${input} mb-3`} value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="18000" />
                <label className="block text-sm font-medium mb-1" htmlFor="m-cat">Kategori</label>
                <input id="m-cat" list="m-cats" className={`${input} mb-5`} value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Minuman Kopi" />
                <datalist id="m-cats">{categories.map((c) => <option key={c} value={c} />)}</datalist>
                <div className="flex gap-2">
                    {editingId && (
                        <button type="button" onClick={reset} className="px-4 py-2 rounded-lg border border-stone-300 text-sm">
                            Batal
                        </button>
                    )}
                    <button type="submit" disabled={saving}
                        className="flex-1 py-2 rounded-lg bg-stone-900 hover:bg-stone-700 text-white font-semibold disabled:opacity-40">
                        {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Tambah'}
                    </button>
                </div>
            </form>

            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-stone-50 text-stone-500 text-left">
                        <tr>
                            <th className="px-4 py-3 font-medium">Menu</th>
                            <th className="px-4 py-3 font-medium">Kategori</th>
                            <th className="px-4 py-3 font-medium text-right">Harga</th>
                            <th className="px-4 py-3 font-medium text-center">Status</th>
                            <th className="px-4 py-3"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        {menu.length === 0 && (
                            <tr><td colSpan="5" className="px-4 py-8 text-center text-stone-500">Belum ada menu.</td></tr>
                        )}
                        {menu.map((m) => (
                            <tr key={m._id} className={editingId === m._id ? 'bg-amber-50' : ''}>
                                <td className="px-4 py-3 font-medium">{m.name}</td>
                                <td className="px-4 py-3 text-stone-600">{m.category}</td>
                                <td className="px-4 py-3 text-right">{rupiah(m.price)}</td>
                                <td className="px-4 py-3 text-center">
                                    <button onClick={() => toggle(m)}
                                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                                            m.isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'
                                        }`}
                                        title="Klik untuk mengubah status">
                                        {m.isAvailable ? 'Tersedia' : 'Habis'}
                                    </button>
                                </td>
                                <td className="px-4 py-3 text-right whitespace-nowrap">
                                    <button onClick={() => startEdit(m)} className="text-amber-700 hover:underline mr-3">Edit</button>
                                    <button onClick={() => remove(m)} className="text-red-600 hover:underline">Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MenuView;
