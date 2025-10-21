# MERN Dashboard Backend

This is the backend part of the MERN Dashboard project, built with **Node.js**, **Express**, **MongoDB**, and **Redis**.  

It provides REST APIs for managing transactions, authentication, and other dashboard functionalities.

---

## Features

- User authentication (Login/Register)
- Transaction management (CRUD operations)
- Dashboard APIs for total and recent expenses
- Redis caching for improved performance
- MongoDB for persistent storage
- Cross-origin requests enabled (CORS)
- Secure cookies and JWT authentication

---

## Prerequisites

- Node.js >= 18
- npm or yarn
- MongoDB instance running
- Redis server running
- Optional: Postman for testing APIs

---

## Setup

1. Navigate to the backend folder:

```bash
cd backend
````

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file:

```env
PORT=8000
MONGO_URI=mongodb://localhost:27017/dashboard
JWT_SECRET=your_jwt_secret
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
```

4. Start the backend server:

```bash
npm run dev
```

> The server will run at `http://localhost:8000` by default.

5. Production mode:

```bash
npm run build
npm start
```

---

## Redis Usage

* Redis is used for caching frequently accessed data to reduce MongoDB load.
* Default configuration uses `REDIS_HOST` and `REDIS_PORT` from `.env`.
* Example usage in code:

```js
import Redis from 'ioredis';

const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT),
});

await redis.set('key', 'value', 'EX', 3600); // expires in 1 hour
const value = await redis.get('key');
```

---

## API Endpoints

### Transactions

| Method | Endpoint                   | Description              |
| ------ | -------------------------- | ------------------------ |
| GET    | `/api/v1/transactions/all` | Get all transactions     |
| POST   | `/api/v1/transactions`     | Create a new transaction |
| GET    | `/api/v1/transactions/:id` | Get transaction by ID    |
| PUT    | `/api/v1/transactions/:id` | Update transaction by ID |
| DELETE | `/api/v1/transactions/:id` | Delete transaction by ID |

### Authentication

| Method | Endpoint                | Description     |
| ------ | ----------------------- | --------------- |
| POST   | `/api/v1/auth/register` | Register a user |
| POST   | `/api/v1/auth/login`    | Login a user    |
| POST   | `/api/v1/auth/logout`   | Logout a user   |

---

## Notes

* CORS is enabled with credentials support for the frontend.
* Cookies are signed and HTTP-only by default for security.
* JWT is used for authentication and expires based on configuration.
* Redis cache helps improve API performance, especially for dashboard statistics.

---

## Folder Structure

```text
backend/
├─ src/
│  ├─ controllers/   # Route controllers
│  ├─ middleware/    # Auth, error handling, etc.
│  ├─ models/        # Mongoose models
│  ├─ routes/        # API routes
│  ├─ utils/         # Helper functions, Redis, etc.
│  └─ app.js         # Express app
├─ package.json
├─ .env
└─ README.md
```

```

---

This README now includes **setup, Redis, API endpoints, testing instructions, notes, and folder structure**.  


