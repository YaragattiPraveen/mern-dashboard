import { FiPlus } from "react-icons/fi";
import { useEffect, useState } from "react";
import ExpensesChart from "./ExpensesChart";
import SectionTitle from "./SectionTitle";
import ExpenseItem from "./ExpenseItem";
import { useTheme } from "../Context/ThemeContext";

interface Transaction {
  _id: string;
  title: string;
  amount: number;
  category: string;
  type: string;
  date: string;
}

const LeftSection = () => {
  const { theme } = useTheme();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch transactions
  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "http://localhost:8000/api/v1/transactions/all?page=1&limit=20",
        { credentials: "include" }
      );
      const data = await res.json();
      if (data.success) {
        setTransactions(data.data.transactions);
      }
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Separate today vs previous transactions
  const todayDate = new Date().toISOString().split("T")[0];
  const todayTx = transactions.filter((t) => t.date.startsWith(todayDate));
  const previousTx = transactions.filter((t) => !t.date.startsWith(todayDate));

  return (
    <div className="w-full px-4 py-3 md:px-20 md:py-16 lg:flex-1 lg:min-w-0">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start w-full sm:justify-between flex-wrap">
        <div>
          <h1
            className={`text-2xl sm:text-3xl tracking-widest font-extrabold ${
              theme === "light" ? " text-white" : " text-black"
            } `}
          >
            Expenses
          </h1>
          <p
            className={`mt-1 ${
              theme === "light" ? " text-white" : " text-black"
            } `}
          >
            01 – 25 March, 2020
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {/* Static avatars for now */}
            {[
              "https://images.unsplash.com/photo-1628157588553-5eeea00af15c?ixlib=rb-4.0.3&auto=format&fit=crop&w=880&q=80",
              "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=2940",
              "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1480",
            ].map((x) => (
              <img
                alt="Profile-Img"
                key={x}
                src={x}
                className="h-8 w-8 rounded-full bg-slate-200 grid place-items-center ring-2 ring-white text-slate-600 text-xs font-semibold"
              />
            ))}
          </div>
          <button
            className="ml-2 rounded-full border border-slate-200 p-2 hover:bg-slate-50"
            aria-label="add"
          >
            <FiPlus size={20} />
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="overflow-hidden">
        <ExpensesChart height={200} transactions={transactions} />
      </div>

      <h2
        className={`text-lg font-bold ${
          theme === "light" ? " text-white" : " text-black"
        }`}
      >
        Transactions
      </h2>
      <div className="mt-2 space-y-4 h-[300px] overflow-auto">
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <>
            <div>
              <SectionTitle more>Today</SectionTitle>
              <div className="border-t-2">
                {todayTx.length > 0 ? (
                  todayTx.map((t) => (
                    <ExpenseItem
                      key={t._id}
                      item={{
                        icon: <FiPlus />, // you can choose appropriate icon
                        color:
                          t.category === "food"
                            ? "bg-blue-500"
                            : "bg-green-500",
                        title: t.title,
                        note: t.category,
                        time: new Date(t.date).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        }),
                        amount: t.amount,
                      }}
                    />
                  ))
                ) : (
                  <p className="text-gray-400 p-2">No transactions today</p>
                )}
              </div>
            </div>

            <div>
              <SectionTitle more>Previous</SectionTitle>
              <div className="border-t-2">
                {previousTx.length > 0 ? (
                  previousTx.map((t) => (
                    <ExpenseItem
                      key={t._id}
                      item={{
                        icon: <FiPlus />, // replace with the appropriate icon
                        color:
                          t.category === "food"
                            ? "bg-blue-500"
                            : "bg-green-500",
                        title: t.title,
                        note: t.category,
                        time: new Date(t.date).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        }),
                        amount: t.amount,
                      }}
                    />
                  ))
                ) : (
                  <p className="text-gray-400 p-2">No previous transactions</p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LeftSection;
