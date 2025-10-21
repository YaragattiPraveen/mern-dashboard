import { useEffect, useState, lazy, Suspense } from "react";

interface Transaction {
  _id: string;
  title: string;
  amount: number;
  category: string;
  type: string;
  date: string;
}

// Lazy load ExpensesChart
const ExpensesChart = lazy(() => import("../ExpensesChart"));

const Expenses = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch transactions from API
  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const baseUrl = "http://localhost:8000"; // Replace with your actual base URL
      const res = await fetch(
        `${baseUrl}/api/v1/transactions/all?page=1&limit=10`,
        { credentials: "include" }
      );
      const data = await res.json();
      if (data.success) setTransactions(data.data.transactions);
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Calculate total expense
  const totalExpense = transactions.reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="p-10 w-full space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          className="bg-white shadow-md rounded-xl p-6 text-center"
          role="region"
          aria-labelledby="total-expenses"
        >
          <h2
            id="total-expenses"
            className="text-gray-500 text-sm font-medium"
          >
            Total Expenses
          </h2>
          <p className="text-2xl font-semibold mt-2">₹{totalExpense}</p>
        </div>

        <div
          className="bg-white shadow-md rounded-xl p-6 text-center"
          role="region"
          aria-labelledby="monthly-budget"
        >
          <h2
            id="monthly-budget"
            className="text-gray-500 text-sm font-medium"
          >
            Monthly Budget
          </h2>
          <p className="text-2xl font-semibold mt-2">₹50,000</p>
        </div>
      </div>

      {/* Chart with Suspense */}
      <Suspense
        fallback={
          <div className="text-center text-gray-500">Loading chart...</div>
        }
      >
        <ExpensesChart height={180} transactions={transactions} />
      </Suspense>

      {/* Recent Expenses */}
      <div
        className="bg-white h-[200px] overflow-auto shadow-md rounded-xl p-6"
        role="region"
        aria-labelledby="recent-expenses"
      >
        <h3
          id="recent-expenses"
          className="text-lg font-semibold mb-4"
        >
          Recent Expenses
        </h3>

        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : transactions.length === 0 ? (
          <p className="text-gray-400">No recent expenses found.</p>
        ) : (
          <ul className="space-y-3" role="list">
            {transactions.map((t) => (
              <li
                key={t._id}
                className="flex justify-between text-gray-700 border-b pb-2 last:border-none"
              >
                <span>{t.title}</span>
                <span className="font-medium">₹{t.amount}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Expenses;
