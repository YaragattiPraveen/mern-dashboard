import { useEffect, useState, lazy, Suspense } from "react";
import { useTheme } from "../../Context/ThemeContext";
import { toast } from "react-toastify";
import { CSVLink } from "react-csv";
import * as XLSX from "xlsx";

interface Transaction {
  _id: string;
  title: string;
  amount: number;
  category: string;
  type: string;
  date: string;
}

const WalletsComponent: React.FC = () => {
  const { theme } = useTheme();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const limit = 5;

  const baseUrl = "http://localhost:8000";

  // Fetch Transactions
  const fetchTransactions = async (pageNum = 1) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${baseUrl}/api/v1/transactions/all?page=${pageNum}&limit=${limit}`,
        { credentials: "include" }
      );
      const data = await res.json();

      if (data.success) {
        setTransactions(data.data.transactions);
        setTotalRecords(data.data.totalRecords || 0);
      } else {
        toast.error(data.message || "Failed to fetch transactions");
      }
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
      toast.error("Error fetching transactions");
    } finally {
      setLoading(false);
    }
  };

  // Delete Transaction
  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${baseUrl}/api/v1/transactions/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();

      if (data.success) {
        toast.success("Transaction deleted successfully!");
        fetchTransactions(page);
      } else {
        toast.error(data.message || "Failed to delete transaction");
      }
    } catch (err) {
      console.error("Error deleting transaction:", err);
      toast.error("Error deleting transaction");
    }
  };

  // Export to Excel
  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(transactions);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Transactions");
    XLSX.writeFile(wb, "Transactions.xlsx");
  };

  useEffect(() => {
    fetchTransactions(page);
  }, [page]);

  const totalPages = Math.ceil(totalRecords / limit);
  const textColor = theme === "light" ? "text-white" : "text-black";
  const borderColor = theme === "light" ? "border-gray-200" : "border-gray-700";

  return (
    <div className="p-10 w-full space-y-8">
      {/* Total Balance */}
      <div
        className="shadow-md rounded-xl p-6 text-center"
        role="region"
        aria-labelledby="total-balance"
      >
        <h2 id="total-balance" className={`text-sm font-medium ${textColor}`}>
          Total Balance
        </h2>
        <p className={`text-2xl font-semibold mt-2 ${textColor}`}>₹1,85,000</p>
      </div>

      {/* Transactions Table */}
      <div
        className="shadow-md rounded-xl p-6 overflow-x-auto"
        role="region"
        aria-labelledby="transactions-heading"
      >
        <div className="flex justify-between items-center mb-4">
          <h3
            id="transactions-heading"
            className={`text-lg font-semibold ${textColor}`}
          >
            Transactions
          </h3>
          <div className="flex gap-2">
            <CSVLink
              data={transactions}
              filename="Transactions.csv"
              className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              Export CSV
            </CSVLink>
            <button
              onClick={exportToExcel}
              className="px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600"
            >
              Export Excel
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-gray-400">Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p className="text-gray-400">No transactions found.</p>
        ) : (
          <table className="min-w-full text-sm text-left border-collapse">
            <thead>
              <tr className={`border-b ${borderColor}`}>
                <th className={`p-2 ${textColor}`}>Title</th>
                <th className={`p-2 ${textColor}`}>Category</th>
                <th className={`p-2 ${textColor}`}>Type</th>
                <th className={`p-2 ${textColor}`}>Amount</th>
                <th className={`p-2 ${textColor}`}>Date</th>
                <th className={`p-2 ${textColor}`}>Action</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {transactions.map((t) => (
                <tr key={t._id} className={`border-b ${borderColor}`}>
                  <td className={`p-2 ${textColor}`}>{t.title}</td>
                  <td className={`p-2 ${textColor}`}>{t.category}</td>
                  <td className={`p-2 ${textColor}`}>{t.type}</td>
                  <td className={`p-2 ${textColor}`}>₹{t.amount}</td>
                  <td className={`p-2 ${textColor}`}>
                    {new Date(t.date).toLocaleDateString()}
                  </td>
                  <td className="p-2">
                    <button
                      onClick={() => handleDelete(t._id)}
                      className="px-2 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-4 gap-3">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1 bg-gray-300 rounded-md disabled:opacity-50"
            >
              Prev
            </button>
            <span className={`${textColor}`}>
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1 bg-gray-300 rounded-md disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Lazy load Wallets
const LazyWallets = lazy(() => Promise.resolve({ default: WalletsComponent }));

export default function Wallets() {
  return (
    <Suspense
      fallback={
        <div className="text-center text-gray-400">Loading Wallets...</div>
      }
    >
      <LazyWallets />
    </Suspense>
  );
}
