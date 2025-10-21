import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ThemeProvider } from "./Context/ThemeContext.tsx";

// ✅ Lazy load App component (reduces initial bundle size)
const App = lazy(() => import("./App.tsx"));

// ✅ React Toastify imports
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      {/* ✅ Suspense fallback for lazy App */}
      <Suspense
        fallback={
          <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-blue-500"></div>
          </div>
        }
      >
        <App />
      </Suspense>

      {/* ✅ Toast container remains globally available */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored" // you can switch to "dark" or "light"
      />
    </ThemeProvider>
  </StrictMode>
);
