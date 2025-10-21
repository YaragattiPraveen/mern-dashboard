import { FiMoon, FiSun } from "react-icons/fi";
import { useEffect } from "react";
import { useTheme } from "../Context/ThemeContext";
import type { sideBarProps } from "./Typescript/TypescriptTypes";
import { toast } from "react-toastify"; // ✅ import toast
import "react-toastify/dist/ReactToastify.css";

const SideBar = ({
  currentPage,
  setCurrentPage,
  setIsAuthOpen,
}: sideBarProps) => {
  const {
    theme,
    toggleTheme,
    isLoggedIn,
    setIsLoggedIn,
    user,
    setUser,
    loading,
  } = useTheme();

  // On mount, check localStorage for user to persist login
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser && !isLoggedIn) {
      setUser(JSON.parse(storedUser));
      setIsLoggedIn(true);
    }
  }, [isLoggedIn, setIsLoggedIn, setUser]);

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/v1/users/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) {
        toast.error("Logout failed. Please try again.");
        return;
      }

      setIsLoggedIn(false);
      setUser(null);
      localStorage.removeItem("user");
      toast.success("Logged out successfully!"); // ✅ show success toast
    } catch (err) {
      console.error("Logout Error:", err);
      toast.error("Logout failed. Please try again."); // ✅ show error toast
    }
  };

  const navItems = [
    { label: "Dashboard" },
    { label: "Expenses" },
    { label: "Wallets" },
    { label: "Summary" },
    { label: "Accounts" },
    { label: "Settings" },
  ];

  if (loading) return null;

  return (
    <aside
      className={`hidden lg:block shrink-0 ${
        theme === "light" ? "bg-white text-black" : "bg-black text-slate-200"
      }`}
    >
      {/* Profile Info (only if logged in) */}
      {/* Profile Info (only if logged in) */}
      {isLoggedIn && user && (
        <div className="flex items-center justify-between py-6 px-4">
          <div className="space-y-3">
            <div className="relative w-24 md:w-24">
              <img
                src={
                  user.profileImg ||
                  "https://images.unsplash.com/photo-1628157588553-5eeea00af15c"
                }
                alt="Avatar user"
                className="w-24 h-20 md:w-24 rounded-lg"
                loading="lazy" // ✅ lazy load the image
              />
            </div>
            <div>
              <h2
                className={`font-bold text-xl md:text-2xl ${
                  theme === "light" ? "text-black" : "text-slate-200"
                }`}
              >
                {user.name}
              </h2>
              <p
                className={`text-base py-2 ${
                  theme === "light" ? "text-black" : "text-slate-200"
                }`}
              >
                {user.email}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="mt-8 space-y-2 px-4">
        {navItems.map((item, ind) => (
          <button
            key={item.label}
            onClick={() => setCurrentPage(ind)}
            className={`w-full text-2xl font-semibold py-3 text-left rounded-xl transition-all duration-200 ${
              currentPage === ind
                ? theme === "light"
                  ? "bg-black/10 text-black"
                  : "bg-white/10 text-white"
                : theme === "light"
                ? "bg-white text-black hover:bg-black/5 hover:text-black"
                : "bg-black text-slate-300 hover:bg-white/5 hover:text-slate-200"
            }`}
          >
            {item.label}
          </button>
        ))}

        {/* Login / Logout button */}
        {!isLoggedIn ? (
          <button
            onClick={() => setIsAuthOpen(true)}
            className={`w-full text-2xl font-semibold py-3 text-left rounded-xl transition-all duration-200 ${
              theme === "light"
                ? "bg-white text-black hover:bg-black/5 hover:text-black"
                : "bg-black text-slate-300 hover:bg-white/5 hover:text-slate-200"
            }`}
          >
            Login
          </button>
        ) : (
          <button
            onClick={handleLogout}
            className={`w-full text-2xl font-semibold py-3 text-left rounded-xl transition-all duration-200 ${
              theme === "light"
                ? "bg-white text-black hover:bg-black/5 hover:text-black"
                : "bg-black text-slate-300 hover:bg-white/5 hover:text-slate-200"
            }`}
          >
            Logout
          </button>
        )}
        {/* Theme Toggle */}
        <div className="flex justify-start py-4">
          <button
            onClick={toggleTheme}
            className={`flex items-center gap-2 px-3 py-2 border rounded-lg transition ${
              theme === "light"
                ? "border-gray-300 hover:bg-gray-100"
                : "border-gray-700 hover:bg-gray-800"
            }`}
          >
            {theme === "light" ? (
              <>
                <FiMoon size={18} />
                <span>Dark</span>
              </>
            ) : (
              <>
                <FiSun size={18} />
                <span>Light</span>
              </>
            )}
          </button>
        </div>
      </nav>
    </aside>
  );
};

export default SideBar;
