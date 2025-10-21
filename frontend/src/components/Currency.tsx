import { useTheme } from "../Context/ThemeContext";

interface CurrencyProps {
  value: number;
}

export default function Currency({ value }: CurrencyProps) {
  const { theme } = useTheme();

  // Format number as currency (₹10,000)
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(Math.abs(value));

  // Determine color based on value and theme
  const textColor =
    value < 0
      ? theme === "dark"
        ? "text-red-400"
        : "text-red-600"
      : theme === "dark"
      ? "text-emerald-400"
      : "text-emerald-600";

  return (
    <span className={`font-medium ${textColor}`}>
      {value < 0 ? "-" : ""}
      {formatted}
    </span>
  );
}

