import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "../Context/ThemeContext";

interface ExpensesChartProps {
  height?: number;
  transactions?: {
    _id: string;
    title: string;
    amount: number;
    category: string;
    type: string;
    date: string;
  }[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-white border border-gray-200 shadow-md rounded-lg p-4 text-sm space-y-1">
        <p className="font-semibold text-gray-800">Date: {label}</p>
        {Object.keys(d)
          .filter((k) => k !== "date")
          .map((key) => (
            <p key={key} className="capitalize">
              {key}: ₹{d[key]}
            </p>
          ))}
      </div>
    );
  }
  return null;
};

const ExpensesChart = ({ height = 300, transactions = [] }: ExpensesChartProps) => {
  const { theme } = useTheme();

  // Aggregate transactions by date & category
  const chartData = transactions.reduce<Record<string, any>[]>((acc, t) => {
    const date = new Date(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    let dayEntry = acc.find((d) => d.date === date);
    if (!dayEntry) {
      dayEntry = { date };
      acc.push(dayEntry);
    }
    dayEntry[t.category] = (dayEntry[t.category] || 0) + t.amount;
    return acc;
  }, []);

  const categories = Array.from(new Set(transactions.map((t) => t.category)));
  const colors = ["#3b82f6", "#a855f7", "#facc15", "#ef4444", "#10b981"];
  const categoryColors: Record<string, string> = {};
  categories.forEach((cat, idx) => {
    categoryColors[cat] = colors[idx % colors.length];
  });

  return (
    <>
      <h2
        className={`text-lg font-bold py-4 ${
          theme === "light" ? "text-black" : "text-white"
        }`}
      >
        Weekly Expenses
      </h2>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={chartData} barGap={8}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme === "light" ? "#e5e7eb" : "#374151"} />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          {categories.map((cat) => (
            <Bar key={cat} dataKey={cat} stackId="a" fill={categoryColors[cat]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </>
  );
};

export default ExpensesChart;
