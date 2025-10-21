import { FiBell, FiMenu, FiX } from "react-icons/fi";
import type { Navbarprops } from "./Typescript/TypescriptTypes";


const Navbar = ({ sidebarOpen, setSidebarOpen }: Navbarprops) => {
  return (
    <div>
      {/* Mobile/Tablet top bar */}
      <div className="px-4 py-4 lg:hidden flex items-center justify-between w-full">
        <button
          onClick={() => setSidebarOpen(true)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-700 shadow-sm active:scale-[.98]"
          aria-label="open sidebar"
        >
          <FiMenu size={20} />
        </button>
        <div className="text-slate-400 text-sm">01 – 25 March, 2020</div>
      </div>

      {/* Drawer (mobile/tablet) lives OUTSIDE the grid */}
      {sidebarOpen && (
        <>
          {/* Drawer (mobile/tablet) lives OUTSIDE the grid — SMOOTH ANIMATED */}
          <div
            className={`fixed inset-0 z-40 lg:hidden ${
              sidebarOpen ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Overlay fade */}
            <div
              onClick={() => setSidebarOpen(false)}
              className={`
            absolute inset-0 bg-slate-900/40 backdrop-blur-sm
            transition-opacity duration-300
            ${sidebarOpen ? "opacity-100" : "opacity-0"}
            motion-reduce:transition-none
          `}
            />

            {/* Drawer slide */}
            <aside
              role="dialog"
              aria-modal="true"
              tabIndex={-1}
              className={`
            absolute inset-y-0 left-0 w-[260px] bg-black text-slate-200 p-6 shadow-2xl
            transform will-change-transform
            transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            motion-reduce:transition-none motion-reduce:transform-none
          `}
            >
              <div className="flex items-center justify-between">
                <img
                  src="https://images.unsplash.com/photo-1628157588553-5eeea00af15c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80"
                  alt="Avatar user"
                  className="w-14 md:w-14 rounded-lg"
                />
                <div className="flex items-center gap-2">
                  <button
                    className="rounded-full p-2 hover:bg-slate-800"
                    aria-label="notifications"
                  >
                    <FiBell size={20} />
                  </button>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="rounded-full p-2 hover:bg-slate-800"
                    aria-label="close sidebar"
                  >
                    <FiX size={20} />
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-lg font-semibold">Samantha</div>
                <div className="text-slate-400 text-sm">samantha@email.com</div>
              </div>

              <nav className="mt-8 space-y-2">
                {[
                  { label: "Dashboard" },
                  { label: "Expenses", active: true },
                  { label: "Wallets" },
                  { label: "Summary" },
                  { label: "Accounts" },
                  { label: "Settings" },
                ].map((item) => (
                  <button
                    key={item.label}
                    className={`w-full text-left rounded-xl px-4 py-3 font-medium transition ${
                      item.active 
                        ? "bg-white/10 text-white"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </aside>
          </div>
        </>
      )}
    </div>
  );
};

export default Navbar;
