import {
  createContext,
  useState,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import type {
  ExtendedThemeContextType,
  Theme,
  UserType,
} from "../components/Typescript/TypescriptTypes";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ThemeContext = createContext<
  (ExtendedThemeContextType & { loading: boolean }) | undefined
>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("dark");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  // Persist theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme;
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Initialize user safely
  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser && savedUser !== "undefined" && savedUser !== "null") {
      try {
        const parsedUser = JSON.parse(savedUser);
        if (parsedUser) {
          setUser(parsedUser);
          setIsLoggedIn(true);
        }
      } catch (err) {
        console.error("Failed to parse user from localStorage:", err);
        localStorage.removeItem("user");
      } finally {
        setLoading(false);
      }
    } else {
      // Fetch from backend if no valid user in localStorage
      fetch("http://localhost:8000/api/v1/users/user-profile", {
        credentials: "include",
      })
        .then(async (res) => {
          const data = await res.json();
          if (res.ok) {
            if (data.loggedIn && data.user) {
              setUser(data.user);
              setIsLoggedIn(true);
              localStorage.setItem("user", JSON.stringify(data.user));
            }
          } else {
            toast.error(data.message || "Failed to fetch user profile");
          }
          setLoading(false);
        })
        .catch(() => {
          toast.error("Unable to fetch user profile. Please try again.");
          setLoading(false);
        });
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        isLoggedIn,
        setIsLoggedIn,
        user,
        setUser,
        loading,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};
