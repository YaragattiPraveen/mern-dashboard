import { useState, Suspense, lazy } from "react";
import { useTheme } from "./Context/ThemeContext";

// ✅ Lazy import components (they’ll load only when needed)
const Navbar = lazy(() => import("./components/Navbar"));
const MainSection = lazy(() => import("./components/MainSection"));

export default function ExpensesDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen w-full ${
        theme === "light" ? "bg-white text-black" : "bg-black text-slate-200"
      } flex flex-col`}
    >
      {/* ✅ Suspense provides fallback while components load */}
      <Suspense
        fallback={<div className="text-center mt-10">Loading Dashboard...</div>}
      >
        <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <MainSection />
      </Suspense>
    </div>
  );
}
