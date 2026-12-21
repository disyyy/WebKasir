// server/seed.js
const mongoose = require('mongoose');
const Menu = require('./models/Menu');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Daftar Menu Awal
const menuItems = [
    { name: 'Espresso', price: 25000, category: 'Minuman Kopi' },
    { name: 'Latte', price: 35000, category: 'Minuman Kopi' },
    { name: 'Croissant', price: 20000, category: 'Snack' },
    { name: 'Nasi Goreng Kampung', price: 45000, category: 'Makanan Berat' },
    { name: 'Ice Lemon Tea', price: 18000, category: 'Minuman Non-Kopi' },
];

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB Connected for Seeding...');
    } catch (err) {
        console.error(`DB Connection Error: ${err.message}`);
        process.exit(1);
    }
};

const importData = async () => {
    await connectDB();
    try {
        // Hapus data menu yang sudah ada (opsional)
        await Menu.deleteMany(); 
        
        // Masukkan data baru
        await Menu.insertMany(menuItems);

        // Akun demo untuk login pertama kali (dibuat sekali saja)
        if (!(await User.findOne({ username: 'kasir' }))) {
            const password = await bcrypt.hash('kasir123', 10);
            await User.create({ username: 'kasir', password, role: 'kasir' });
            console.log('👤 Akun demo dibuat: kasir / kasir123');
        }
        
        console.log('✨ Data Menu berhasil di-import!');
        process.exit();
    } catch (error) {
        console.error(`❌ Error importing data: ${error}`);
        process.exit(1);
    }
};

importData();