# Ledger — Expense Tracker

A full-stack expense tracking app built with the MERN stack and Tailwind CSS.
Register, log in, and track your spending with category breakdowns and monthly summaries.

## Features

- JWT authentication (register / login, protected routes)
- Create, read, update, delete expenses
- Filter expenses by category
- Dashboard with total spend, this-month spend, and a category breakdown chart
- Responsive, distinctly-styled UI (Tailwind CSS)

## Tech stack

- **Frontend:** React (Vite), React Router, Tailwind CSS, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JSON Web Tokens, bcrypt password hashing

## Project structure

```
expense-tracker/
├── server/          # Express API
│   ├── config/      # DB connection
│   ├── models/      # Mongoose schemas (User, Expense)
│   ├── controllers/ # Route handlers
│   ├── routes/      # API routes
│   ├── middleware/  # JWT auth middleware
│   └── server.js
└── client/          # React app
    └── src/
        ├── api/       # Axios instance
        ├── context/   # Auth context
        ├── components/
        └── pages/
```

## Getting started

### Prerequisites

- Node.js 18+
- A MongoDB instance (local, or a free cluster on MongoDB Atlas)

### 1. Backend setup

```bash
cd server
cp .env
# edit .env with your MongoDB URI and a JWT secret
npm install
npm run dev
```

The API runs on `http://localhost:5000` by default.

### 2. Frontend setup

```bash
cd client
cp .env
npm install
npm run dev
```

The app runs on `http://localhost:5173` by default.

### 3. Use it

Open `http://localhost:5173`, register an account, and start logging expenses.

## API reference

| Method | Endpoint              | Description                 | Auth |
| ------ | --------------------- | --------------------------- | ---- |
| POST   | /api/auth/register    | Create an account           | No   |
| POST   | /api/auth/login       | Log in                      | No   |
| GET    | /api/auth/me          | Get current user            | Yes  |
| GET    | /api/expenses         | List expenses (filterable)  | Yes  |
| POST   | /api/expenses         | Create an expense           | Yes  |
| PUT    | /api/expenses/:id     | Update an expense           | Yes  |
| DELETE | /api/expenses/:id     | Delete an expense           | Yes  |
| GET    | /api/expenses/summary | Totals & category breakdown | Yes  |

## Deployment notes

- Backend: deploy to Render, Railway, or Fly.io; set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` as environment variables.
- Frontend: deploy to Vercel or Netlify; set `VITE_API_URL` to your deployed backend URL.
- Database: use a free MongoDB Atlas cluster for a hosted deployment.

## License

MIT
