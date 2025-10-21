import { useTheme } from "../Context/ThemeContext";
import Currency from "./Currency";
import type { today } from "./Data/Contants";

function ExpenseItem({ item }: { item: (typeof today)[number] }) {
  const { theme } = useTheme();
  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <div
          className={`h-10 w-10 shrink-0 rounded-full grid place-items-center ${item.color}`}
        >
          {item.icon}
        </div>
        <div>
          <div
            className={`${
              theme === "light" ? " text-white" : " text-black"
            }  font-medium leading-none`}
          >
            {item.title}
          </div>
          <div
            className={`${
              theme === "light" ? " text-white" : " text-black"
            }  text-sm mt-1 flex flex-wrap items-center gap-2`}
          >
            <span>{item.time}</span>
            <span className="hidden sm:inline">•</span>
            <span>{item.note}</span>
          </div>
        </div>
      </div>
      <div className="font-semibold tracking-tight sm:text-right">
        <Currency value={item.amount} />
      </div>
    </div>
  );
}

export default ExpenseItem;
