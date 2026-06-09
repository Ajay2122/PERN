# PERN Stack App — Todo CRUD with Auth

"(Get-PSReadLineOption).HistorySavePath & Get-Content (Get-PSReadLineOption).HistorySavePath"

A full-stack web application built with the **PERN** stack (PostgreSQL, Express, React, Node.js) featuring user authentication and a full CRUD todo manager.

---

## Tech Stack

| Layer     | Technology                        | Version  |
|-----------|-----------------------------------|----------|
| Database  | PostgreSQL                        | 18.x     |
| Backend   | Node.js + Express                 | 5.x      |
| Auth      | JSON Web Token (JWT) + bcryptjs   | —        |
| Validation| Joi                               | 18.x     |
| Frontend  | React + Vite                      | 18.x / 5.x |
| Routing   | React Router DOM                  | 6.x      |
| HTTP      | Axios                             | 1.x      |

---

## Project Structure

```
PERN/
├── index.js                        ← Express entry point
├── package.json                    ← Backend deps + dev scripts
├── .env                            ← Environment variables (not committed)
├── .env.example                    ← Template for environment variables
│
├── src/
│   ├── config/
│   │   └── db.js                   ← PostgreSQL pool connection
│   ├── controllers/
│   │   ├── auth.controller.js      ← register & login logic
│   │   └── todo.controller.js      ← CRUD logic
│   ├── middleware/
│   │   ├── auth.js                 ← JWT verification middleware
│   │   ├── validate.js             ← Joi validation middleware
│   │   └── errorHandler.js         ← Global error handler
│   ├── models/
│   │   ├── user.model.js           ← SQL queries for users
│   │   └── todo.model.js           ← SQL queries for todos
│   ├── routes/
│   │   ├── auth.routes.js          ← /api/auth/*
│   │   └── todo.routes.js          ← /api/todos/* (protected)
│   ├── utils/
│   │   └── response.js             ← Standardized API response helpers
│   ├── validators/
│   │   ├── auth.validator.js       ← Joi schemas for register/login
│   │   └── todo.validator.js       ← Joi schemas for CRUD
│   └── data/
│       └── schema.sql              ← DB table definitions
│
└── client/                         ← React + Vite frontend
    ├── index.html
    ├── vite.config.js              ← Dev server + API proxy config
    ├── package.json
    └── src/
        ├── main.jsx                ← React entry point
        ├── App.jsx                 ← Router setup
        ├── index.css               ← Global styles
        ├── api/
        │   └── axios.js            ← Axios instance + JWT interceptor
        ├── context/
        │   └── AuthContext.jsx     ← Auth state (user, token, login, logout)
        ├── components/
        │   ├── Navbar.jsx
        │   └── PrivateRoute.jsx    ← Redirects unauthenticated users
        └── pages/
            ├── Login.jsx
            ├── Register.jsx
            └── Dashboard.jsx       ← Full CRUD interface
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [PostgreSQL](https://www.postgresql.org/) v14+

---

## Setup

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd PERN
```

### 2. Install dependencies

```bash
# Install backend deps
npm install

# Install frontend deps
npm install --prefix client
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

| Variable      | Description                          | Example              |
|---------------|--------------------------------------|----------------------|
| `PORT`        | Backend server port                  | `5000`               |
| `DB_USER`     | PostgreSQL username                  | `postgres`           |
| `DB_PASSWORD` | PostgreSQL password                  | `yourpassword`       |
| `DB_HOST`     | Database host                        | `localhost`          |
| `DB_PORT`     | Database port                        | `5432`               |
| `DB_NAME`     | Database name                        | `PERN`               |
| `JWT_SECRET`  | Secret key for signing JWT tokens    | `change_this_secret` |

### 4. Create the database

```sql
-- In psql
CREATE DATABASE "PERN";
\c PERN
```

### 5. Run database migrations

```bash
psql -U postgres -d PERN -f src/data/schema.sql
```

---

## Running the App

### Development (both servers together)

```bash
npm run dev
```

This starts:
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:3000` (auto-proxies `/api` → backend)

### Separately

```bash
# Backend only
npm run server

# Frontend only
npm run client
```

---

## API Reference

All responses follow this standard format:

```json
// Success
{ "success": true, "data": <payload> }

// Error
{ "success": false, "message": "Descriptive error message" }
```

### Auth Routes

| Method | Endpoint             | Auth | Body                              | Description        |
|--------|----------------------|------|-----------------------------------|--------------------|
| POST   | `/api/auth/register` | No   | `{ name, email, password }`       | Register new user  |
| POST   | `/api/auth/login`    | No   | `{ email, password }`             | Login, get JWT     |

**Register/Login response `data`:**
```json
{
  "token": "eyJhbGci...",
  "user": { "id": 1, "name": "Ajay", "email": "ajay@example.com" }
}
```

### Todo Routes (JWT required — `Authorization: Bearer <token>`)

| Method | Endpoint           | Body                                        | Description       |
|--------|--------------------|---------------------------------------------|-------------------|
| GET    | `/api/todos`       | —                                           | Get all user todos|
| POST   | `/api/todos`       | `{ title, description? }`                  | Create todo       |
| PUT    | `/api/todos/:id`   | `{ title, description?, completed? }`      | Update todo       |
| DELETE | `/api/todos/:id`   | —                                           | Delete todo       |

---

## Validation Rules

| Field       | Rules                                        |
|-------------|----------------------------------------------|
| `name`      | Required, string, min 2 chars, max 100       |
| `email`     | Required, valid email format                 |
| `password`  | Required, min 6 characters                  |
| `title`     | Required, string, max 255 chars              |
| `description` | Optional, max 1000 chars                  |
| `completed` | Optional, boolean                            |

---

## Changelog

### v1.1.0 — 2026-06-09
- Added Joi validation on all routes (auth + todos)
- Standardized API response format: `{ success, data }` / `{ success, message }`
- Added global error handler middleware (`src/middleware/errorHandler.js`)
- Added 404 handler for unknown routes
- Added `concurrently` — run both servers with `npm run dev`
- Added `src/utils/response.js` — centralized `sendSuccess` / `sendError` helpers
- Added `src/validators/` — separate Joi schema files
- Updated `.gitignore` to include `client/node_modules/`

### v1.0.0 — 2026-06-09
- Initial project setup
- Express backend with PostgreSQL (pg Pool)
- JWT authentication (register + login)
- Protected CRUD API for todos
- React + Vite frontend
- Login, Register, Dashboard pages
- Private route guard

---

## Future Enhancements

> Add items here whenever a new feature is planned or merged.

- [ ] Password reset via email
- [ ] Todo categories / tags
- [ ] Due dates on todos
- [ ] Pagination for todo list
- [ ] Profile page (update name / password)
- [ ] Refresh token support
- [ ] Unit + integration tests (Jest / Vitest)
- [ ] Docker Compose setup
- [ ] CI/CD pipeline (GitHub Actions)

---
