# ☕ WebKasir — Cafe Point of Sale (POS)

A full-stack point-of-sale web application for small cafes. Cashiers log in, take orders from a menu grid, track order status, manage the menu, and see daily sales, replacing paper notes with a simple digital workflow.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens)

![Cashier screen](docs/pos.png)

## 💡 Problem & Solution

Many small cafes still track orders on paper, which makes it hard to see sales totals and slows down service.
**WebKasir** gives cashiers one dashboard to take orders, follow them until they are served, and see how much the cafe sold today, with every transaction stored in a database.

## ✨ Features

| Screen | What it does |
|---|---|
| 🧾 **Kasir** | Menu grid with search and category filter, cart with +/− quantity, live total, save order |
| 📋 **Pesanan** | Order cards with items and total, filter by status, mark as *Selesai* or *Dibatalkan* |
| ☕ **Kelola Menu** | Add, edit and delete menu items; one-click toggle *Tersedia* / *Habis* (sold-out items can't be ordered) |
| 📊 **Laporan** | Today's revenue, completed orders, average order value, 7-day revenue chart, best-selling items |
| 🔐 **Login** | Hashed passwords (bcrypt), JWT-protected API, auto-logout when the token expires |

**Built with business rules in mind:**
- Order totals are **calculated on the server** from menu prices, so a modified request can't change what the customer pays
- Quantity and status values are validated; unavailable items are rejected
- Responsive layout: works on a tablet or phone at the counter

<details>
<summary>📸 More screenshots</summary>

| Orders | Menu management |
|---|---|
| ![Orders](docs/orders.png) | ![Menu](docs/menu.png) |

| Sales report | Login |
|---|---|
| ![Report](docs/report.png) | ![Login](docs/login.png) |

</details>

## 🛠️ Tech Stack

| Layer     | Technology                                          |
|-----------|-----------------------------------------------------|
| Frontend  | React 19, React Router 7, Axios, Tailwind CSS       |
| Backend   | Node.js, Express 5, JSON Web Token, bcryptjs        |
| Database  | MongoDB (Atlas or local) + Mongoose                 |
| Testing   | Jest unit tests, end-to-end flow tested in a browser |

## 📁 Project Structure

```
.
├── client/                 # React frontend
│   └── src/
│       ├── api.js          # Axios instance (base URL, token, 401 handling)
│       ├── format.js       # Rupiah formatting & cart total (unit tested)
│       └── components/     # Login, Dashboard, PosView, OrdersView, MenuView, ReportView
└── server/                 # Express REST API
    ├── config/             # Database connection
    ├── middleware/         # JWT auth middleware
    ├── models/             # User, Menu, Order schemas
    ├── routes/             # /api/auth, /api/menu, /api/orders
    └── seed.js             # Sample menu + demo account
```

## 🔌 API Endpoints

| Method | Endpoint              | Auth | Description                                   |
|--------|-----------------------|------|-----------------------------------------------|
| POST   | `/api/auth/register`  | ❌   | Register a new user                           |
| POST   | `/api/auth/login`     | ❌   | Login, returns JWT, role and username         |
| GET    | `/api/menu`           | ❌   | List menu items                               |
| POST   | `/api/menu`           | ✅   | Add menu item                                 |
| PUT    | `/api/menu/:id`       | ✅   | Update menu item / availability               |
| DELETE | `/api/menu/:id`       | ✅   | Delete menu item                              |
| POST   | `/api/orders`         | ✅   | Create an order `{ items: [{ menuItem, quantity }] }`; total computed server-side |
| GET    | `/api/orders`         | ✅   | List orders (newest first, with menu details) |
| PUT    | `/api/orders/:id`     | ✅   | Update status: `pending` / `completed` / `canceled` |

## 🚀 Getting Started

**Prerequisites:** Node.js 18+ and a MongoDB database (local or Atlas).

```bash
# 1. Backend
cd server
npm install
cp .env.example .env      # fill in MONGO_URI and JWT_SECRET
node seed.js              # sample menu + demo account (resets the menu collection)
npm start                 # http://localhost:5000

# 2. Frontend (new terminal)
cd client
npm install
npm start                 # http://localhost:3000
```

**Demo login:** `kasir` / `kasir123` (created by `seed.js`)

The frontend calls `http://localhost:5000/api` by default. To point it elsewhere, set `REACT_APP_API_URL` before building.

```bash
cd client && npm test     # unit tests
```

## 🗺️ Roadmap

- [ ] Printable / shareable receipts
- [ ] Role-based access (admin manages menu, cashier takes orders)
- [ ] Monthly report and CSV export
- [ ] Deploy (Vercel + Render)

## 👤 Author

**Syafiq Albari** · [GitHub](https://github.com/disyyy)
