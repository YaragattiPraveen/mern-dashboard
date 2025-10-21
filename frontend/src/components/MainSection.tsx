import SideBar from "./SideBar";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Wallets from "./pages/Wallets";
import Summry from "./pages/Summry";
import Accounts from "./pages/Accounts";
import Settings from "./pages/Settings";
import { useState } from "react";
import LoginRegisterModal from "./modal/LoginRegisterModal";
import { useTheme } from "../Context/ThemeContext";

const MainSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { theme } = useTheme();

  let pages = [
    <Dashboard />,
    <Expenses />,
    <Wallets />,
    <Summry />,
    <Accounts />,
    <Settings />,
  ];
  return (
    <>
      {/* CONTAINER adds horizontal padding + right spacing */}
      <div className="w-full py-8  px-4 sm:px-6 lg:px-8 pb-8">
        {/* Main container + grid (20% / 80% on desktop) */}
        <div className="grid grid-cols-1 gap-6 w-full lg:grid-cols-[20%_80%]">
          {/* Static Sidebar (desktop only) */}
          <SideBar
            setIsAuthOpen={setIsAuthOpen}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
          {/* RIGHT area (80%): main content + right rail inside */}
          <main
            className={`rounded-3xl ${
              theme === "light"
                ? " text-white bg-black"
                : " text-black bg-white"
            } shadow-xl w-full
            flex flex-col lg:flex-row lg:items-start
            gap-6 min-w-0`}
          >
            {[pages[currentPage]]}
            <LoginRegisterModal
              isOpen={isAuthOpen}
              setCurrentPage={setCurrentPage}
              onClose={() => {
                setIsAuthOpen(false);
                setCurrentPage(0);
              }}
            />
          </main>
        </div>
      </div>
    </>
  );
};

export default MainSection;
