# ShopEase — MERN E-Commerce Application

A full-stack e-commerce app built with MongoDB, Express, React (Vite), and Node.js.

See [`docs/PROJECT_ARCHITECTURE.md`](docs/PROJECT_ARCHITECTURE.md) for architecture, ER diagram, features, roles, user flow, and the MVC breakdown.

## Project structure

```
ecommerce-app/
├── server/          # Express + MongoDB API
│   ├── config/      # DB connection
│   ├── models/      # Mongoose schemas (User, Product, Order)
│   ├── controllers/ # Business logic
│   ├── routes/      # API route definitions
│   ├── middleware/  # JWT auth + admin guard
│   ├── server.js    # App entry point
│   └── seed.js       # Sample data script
├── client/          # React (Vite) frontend
│   └── src/
│       ├── api/       # Axios instance
│       ├── context/   # Auth + Cart context
│       ├── components/# Navbar, ProductCard, route guards
│       └── pages/     # Home, Product, Cart, Login, Checkout, Orders, Admin
└── docs/            # Architecture documentation
```

## Steps for execution

### 1. Prerequisites
- Node.js (v18+)
- A MongoDB instance — either local (`mongod`) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 2. Backend setup
```bash
cd server
npm install
cp .env.example .env   # then edit MONGO_URI and JWT_SECRET
npm run dev            # starts on http://localhost:5000
```

Optional — populate sample data (1 admin user + 4 products):
```bash
node seed.js
```
This creates an admin login: `admin@example.com` / `admin123`.

### 3. Frontend setup
```bash
cd client
npm install
npm run dev             # starts on http://localhost:5173
```

### 4. Try it out
1. Open `http://localhost:5173`
2. Register a customer account, or log in as the seeded admin
3. Browse products → add to cart → checkout → track order status
4. Log in as admin → `/admin` → add/edit/delete products, update order status

## Environment variables (`server/.env`)
| Variable | Description |
|---|---|
| `PORT` | API port (default 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWTs — use a long random string |
| `JWT_EXPIRES_IN` | Token expiry, e.g. `7d` |
| `CLIENT_URL` | Frontend origin, for CORS |

## Notes for demo screenshots / drive links
Once running locally, capture screenshots of: Home page, Product detail, Cart, Checkout, My Orders, and Admin dashboard — these map to the "Demo Screenshots" and "Drive Links" deliverables in the project execution checklist.
