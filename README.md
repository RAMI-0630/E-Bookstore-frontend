# E-BookStore

A full-stack e-bookstore built with React. Browse books, manage your cart, place orders, and handle authentication — all in one place. This was a personal project I built to practice React concepts like context, reducers, protected routes, and working with a REST API.

## Tech Stack

- **React 19** + **Vite**
- **React Router v7** for navigation
- **Tailwind CSS** for styling
- **React Toastify** for notifications
- **json-server** + **json-server-auth** as a mock backend

## Features

- User registration & login (JWT-based via json-server-auth)
- Browse all books with search & filter support
- Product detail page with ratings
- Add to cart, update quantities, checkout
- Order success/fail flow
- Protected routes (cart, dashboard, orders require login)
- User dashboard to view past orders
- Guest login for quick access

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up your `.env`

Create a `.env` file in the root:

```
VITE_HOST=http://localhost:8000
VITE_GUEST_LOGIN=<guest_email>
VITE_GUEST_PASSWORD=<guest_password>
```

### 3. Start the mock backend

```bash
npm run server
```

### 4. Start the frontend

```bash
npm run dev
```

The app will be running at `http://localhost:5173`.

## Project Structure

```
src/
├── components/     # Shared UI components (Header, Footer, ProductCard, etc.)
├── context/        # Cart and Filter context + reducers
├── hooks/          # Custom hooks
├── pages/          # Page-level components (Home, Products, Cart, Dashboard, etc.)
├── routes/         # Route config + protected route wrapper
└── services/       # API calls (auth, products, data)
```

## Notes

- The backend runs on port `8000` by default — make sure it's running before the frontend
- Auth tokens are stored in `sessionStorage`, so they clear on tab close
- The `data/db.json` file is the database for json-server
