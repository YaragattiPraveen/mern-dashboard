# MERN Dashboard Frontend

This is the frontend part of the MERN Dashboard project, built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

It provides a dashboard with total and recent expenses, charts, and user authentication features.

---

## Features

- Dashboard with summary cards for total and monthly expenses
- Recent expenses list with live data from backend
- Expense charts (lazy-loaded using React Suspense)
- Login/Register modal
- Responsive UI with Tailwind CSS
- Fetches data from backend APIs

---

## Prerequisites

- Node.js >= 18
- npm or yarn
- Backend server running at `http://localhost:8000` (or your custom backend URL)

---

## Setup

1. Navigate to the frontend folder:

```bash
cd frontend
````

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file based on `.env.example` (if available):

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

4. Start the development server:

```bash
npm run dev
```

> The app will run at `http://localhost:5173` by default.

---

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder. You can preview them using:

```bash
npm run preview
```

---

## Testing

This project uses **Vitest** and **React Testing Library** for testing components.

### Run all tests

```bash
npm run test
```

### Run tests in watch mode

```bash
npm run test:watch
```

### Run coverage report

```bash
npm run test:coverage
```

### Notes on Testing

* Components with **lazy-loaded charts** are wrapped in `Suspense` with a fallback.
* Ensure you use `await waitFor(...)` and wrap state updates in `act(...)` when testing asynchronous state changes.
* Example: testing Expenses component with lazy-loaded chart and API fetch.

