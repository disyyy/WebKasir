// client/src/format.js
export const rupiah = (n) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0);

// Total keranjang: [{ item: { price }, qty }] -> angka
export const cartTotal = (cartItems) => cartItems.reduce((sum, c) => sum + c.item.price * c.qty, 0);
