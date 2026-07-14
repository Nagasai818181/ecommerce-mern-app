# ShopEase — E-Commerce Application
### Project Architecture Documentation

---

## 1. Technical Architecture

**Stack:** MERN (MongoDB, Express.js, React, Node.js)

```
┌──────────────────┐        HTTPS/REST (JSON)        ┌───────────────────┐
│   React Client   │ ───────────────────────────────▶ │  Express.js API   │
│  (Vite, Router)  │ ◀─────────────────────────────── │   (Node.js)       │
└──────────────────┘                                  └─────────┬─────────┘
     │        ▲                                                 │
     │        │ JWT stored in localStorage                      │ Mongoose ODM
     ▼        │                                                 ▼
┌──────────────────┐                                  ┌───────────────────┐
│   Browser state   │                                  │   MongoDB Atlas /  │
│ (Auth + Cart ctx)  │                                  │   local instance    │
└──────────────────┘                                  └───────────────────┘
```

- **Client (React + Vite):** Renders UI, manages local cart/auth state via Context API, calls the API via Axios.
- **Server (Express):** Exposes REST endpoints under `/api`, validates requests, applies JWT auth middleware, talks to MongoDB via Mongoose.
- **Database (MongoDB):** Stores users, products, and orders as documents.
- **Auth:** Stateless JWT — token issued at login/register, sent as a `Bearer` header on each request, verified by middleware.

---

## 2. ER Diagram

```
┌────────────────────┐        ┌────────────────────┐        ┌────────────────────┐
│        User         │        │        Order         │        │       Product        │
├────────────────────┤        ├────────────────────┤        ├────────────────────┤
│ _id                  │◀───┐   │ _id                   │  ┌──▶│ _id                   │
│ name                 │    │   │ user (ref User)       │  │   │ name                  │
│ email (unique)       │    └───│ items: [               │  │   │ description           │
│ password (hashed)    │        │   product (ref Product)│──┘   │ price                 │
│ role: customer|admin │        │   name, price, quantity│      │ category              │
│ address               │        │ ]                      │      │ brand                 │
│ phone                 │        │ shippingAddress        │      │ stock                 │
└────────────────────┘        │ paymentMethod          │      │ images[]              │
                                 │ itemsPrice             │      │ ratings{avg,count}    │
                                 │ shippingPrice          │      │ createdBy (ref User)  │
                                 │ totalPrice             │      └────────────────────┘
                                 │ status                 │
                                 │ isPaid / paidAt        │
                                 └────────────────────┘
```

**Relationships**
- One `User` → many `Order`s (1:N)
- One `Order` → many embedded order items, each referencing a `Product` (N:M via embedded array)
- One `User` (admin) → many `Product`s created (1:N via `createdBy`)

---

## 3. Features

**Customer-facing**
- Browse products with search (by keyword) and category filter
- View product detail page with stock and pricing
- Add to cart, adjust quantity, remove items (persisted in `localStorage`)
- Register / log in with JWT-based auth
- Checkout with shipping address and payment method selection
- View order history and live order status

**Admin-facing**
- Add, edit, and delete products
- View all customer orders
- Update order status (pending → processing → shipped → delivered / cancelled)

**System**
- Server-side price recalculation on checkout (never trusts client-submitted totals)
- Stock decrement on order placement, with an out-of-stock guard
- Role-based route protection on both client (route guards) and server (middleware)

---

## 4. Roles and Responsibilities

Since this is a solo project, one person covers all roles below — listed separately to reflect the actual phases of work:

| Role | Responsibility |
|---|---|
| Frontend Developer | Build React components/pages, routing, state management, styling |
| Backend Developer | Build Express routes, controllers, middleware, business logic |
| Database Designer | Design schemas, relationships, indexes (`Product`, `User`, `Order`) |
| QA / Tester | Manually test auth flows, cart logic, checkout, admin CRUD, edge cases (out of stock, invalid login) |
| DevOps / Deployment | Environment configuration, deployment to hosting (e.g. Render/Vercel + MongoDB Atlas) |

---

## 5. User Flow

```
Visitor lands on Home
   │
   ├─▶ Browses / searches products ──▶ Views product detail ──▶ Adds to cart
   │
   ├─▶ Not logged in? ──▶ Register / Login ──▶ redirected back
   │
   ▼
Cart page (review quantities) ──▶ Checkout (shipping + payment) ──▶ Order placed
   │
   ▼
My Orders page (tracks status: pending → processing → shipped → delivered)

Admin flow (parallel):
Admin logs in ──▶ Admin Dashboard
   ├─▶ Products tab: add / edit / delete products
   └─▶ Orders tab: view all orders, update status
```

---

## 6. MVC Pattern in This Project

The backend follows the **Model–View–Controller** pattern (without a traditional server-rendered "View" layer, since React is a separate SPA client acting as the view):

- **Model** (`server/models/`): `User.js`, `Product.js`, `Order.js` — Mongoose schemas defining data shape, validation, and instance methods (e.g. password hashing/comparison).
- **Controller** (`server/controllers/`): `authController.js`, `productController.js`, `orderController.js` — business logic that reads/writes models and returns JSON responses.
- **Routes** (`server/routes/`): map HTTP verbs + URLs to controller functions, acting as the wiring layer between requests and controllers.
- **View**: the React client (`client/src/pages`, `client/src/components`) — consumes the JSON API and renders the UI. This is the "View" in a decoupled, API-first MVC.

This separation keeps data logic (models), business logic (controllers), and presentation (React views) independent and independently testable.
