// server/routes/order.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const Menu = require('../models/Menu');

// @route   POST api/orders
// @desc    Membuat pesanan baru (Private: Hanya Kasir/Admin)
// @access  Private (membutuhkan token)
router.post('/', auth, async (req, res) => {
    // items: [{ menuItem, quantity }]. Total dihitung di server dari harga menu,
    // jadi klien tidak bisa mengirim total yang salah.
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ msg: 'Order must contain at least one item' });
    }

    try {
        const ids = items.map((i) => i.menuItem);
        const menus = await Menu.find({ _id: { $in: ids } });
        const byId = new Map(menus.map((m) => [m.id, m]));

        let totalAmount = 0;
        const cleanItems = [];
        for (const { menuItem, quantity } of items) {
            const menu = byId.get(String(menuItem));
            const qty = Number(quantity);
            if (!menu) return res.status(400).json({ msg: 'Menu item not found' });
            if (!menu.isAvailable) return res.status(400).json({ msg: `${menu.name} is not available` });
            if (!Number.isInteger(qty) || qty < 1) return res.status(400).json({ msg: 'Quantity must be a positive whole number' });
            totalAmount += menu.price * qty;
            cleanItems.push({ menuItem: menu.id, quantity: qty });
        }

        const order = await new Order({ items: cleanItems, totalAmount }).save();
        res.status(201).json(await order.populate('items.menuItem', 'name price category'));
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/orders
// @desc    Mendapatkan semua daftar pesanan (Private: Hanya Kasir/Admin)
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        // Mendapatkan semua pesanan, dan populate data menu
        const orders = await Order.find()
            .sort({ createdAt: -1 })
            .populate('items.menuItem', 'name price category');
        res.json(orders);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/orders/:id
// @desc    Mengubah status pesanan (misal: pending -> completed)
// @access  Private
router.put('/:id', auth, async (req, res) => {
    const { orderStatus } = req.body;
    if (!['pending', 'completed', 'canceled'].includes(orderStatus)) {
        return res.status(400).json({ msg: 'Invalid order status' });
    }
    try {
        let order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ msg: 'Order not found' });

        order.orderStatus = orderStatus;
        await order.save();
        res.json(await order.populate('items.menuItem', 'name price category'));
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;