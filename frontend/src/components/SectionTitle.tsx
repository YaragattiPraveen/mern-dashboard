import React from "react";
import { FiMoreHorizontal } from "react-icons/fi";
import { useTheme } from "../Context/ThemeContext";

function SectionTitle({
  children,
  more,
}: {
  children: React.ReactNode;
  more?: boolean;
}) {
  const { theme } = useTheme();
  return (
    <div className="flex items-center justify-between">
      <h3
        className={`${
          theme === "light" ? " text-white" : " text-black"
        }  py-2 font-semibold tracking-tight`}
      >
        {children}
      </h3>
      {more && (
        <button
          className="rounded-full p-1 hover:bg-slate-100 text-slate-500"
          aria-label="more"
        >
          <FiMoreHorizontal size={20} />
        </button>
      )}
    </div>
  );
}

export default SectionTitle;
