# ☕ WebKasir — Cafe Point of Sale (POS)

A full-stack point-of-sale web application for small cafes, built to replace manual note-taking with a simple digital workflow. The REST API (auth, menu, orders) is complete; the React frontend currently covers login and a protected dashboard, with menu and order screens in progress.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens)

## 💡 Problem & Solution

Many small cafes still track orders on paper, which makes it hard to see sales totals and slows down service.
**WebKasir** aims to give cashiers one dashboard to view the menu, create orders, and update order status, with every transaction stored in a database for later reporting.

## ✨ Features

- 🔐 **Authentication (API)**: register & login with hashed passwords (bcrypt) and JWT-protected routes
- 📋 **Menu management (API, CRUD)**: add, edit, delete, and toggle availability of items by category (food, drinks, snacks)
- 🧾 **Order management (API)**: create orders with multiple items and quantities, status `pending` / `completed` / `canceled`
- 🛡️ **React frontend**: login page and a protected dashboard, only accessible after login

## 🛠️ Tech Stack

| Layer     | Technology                                   |
|-----------|----------------------------------------------|
| Frontend  | React 19, React Router 7, Axios               |
| Backend   | Node.js, Express 5, JSON Web Token, bcryptjs  |
| Database  | MongoDB Atlas + Mongoose                      |

## 📁 Project Structure

```
.
├── client/            # React frontend
│   └── src/components # Login, Dashboard, ProtectedRoute
└── server/            # Express REST API
    ├── config/        # Database connection
    ├── middleware/    # JWT auth middleware
    ├── models/        # User, Menu, Order schemas
    └── routes/        # /api/auth, /api/menu, /api/orders
```

## 🔌 API Endpoints

| Method | Endpoint              | Auth | Description          |
|--------|-----------------------|------|----------------------|
| POST   | `/api/auth/register`  | ❌   | Register a new user  |
| POST   | `/api/auth/login`     | ❌   | Login, returns JWT   |
| GET    | `/api/menu`           | ❌   | List menu items      |
| POST   | `/api/menu`           | ✅   | Add menu item        |
| PUT    | `/api/menu/:id`       | ✅   | Update menu item     |
| DELETE | `/api/menu/:id`       | ✅   | Delete menu item     |
| POST   | `/api/orders`         | ✅   | Create an order      |
| GET    | `/api/orders`         | ✅   | List orders          |
| PUT    | `/api/orders/:id`     | ✅   | Update order status  |

## 🚀 Getting Started

**Prerequisites:** Node.js 18+ and a MongoDB database (local or Atlas).

```bash
# 1. Backend
cd server
npm install
cp .env.example .env      # then fill in MONGO_URI and JWT_SECRET
node seed.js              # optional: seed sample data
npm start                 # runs on http://localhost:5000

# 2. Frontend (new terminal)
cd client
npm install
npm start                 # runs on http://localhost:3000
```

## 🗺️ Roadmap

- [ ] Menu & order screens in the React dashboard
- [ ] Calculate order totals on the server from menu prices
- [ ] Daily / monthly sales report
- [ ] Printable receipts
- [ ] Role-based access (admin vs cashier)
- [ ] Deploy (Vercel + Render)

## 👤 Author

**Syafiq Albari** · [GitHub](https://github.com/disyyy)
