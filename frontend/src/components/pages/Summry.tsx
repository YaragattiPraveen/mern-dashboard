import { useTheme } from "../../Context/ThemeContext";

const Summry = () => {
  const { theme } = useTheme();

  const summaryData = [
    { label: "Total Income", value: "₹2,50,000" },
    { label: "Total Expenses", value: "₹65,000" },
    { label: "Active Wallets", value: "3" },
    { label: "Pending Payments", value: "₹12,500" },
  ];

  // Theme-based colors
  const textColor = theme === "light" ? "text-white" : "text-black";
  const subTextColor = theme === "light" ? "text-white" : "text-black";

  return (
    <div className="p-10 w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {summaryData.map((item, index) => (
          <div
            key={index}
            className="rounded-xl shadow-md p-6 text-center hover:shadow-lg transition"
          >
            <h3 className={`text-sm font-medium ${subTextColor}`}>{item.label}</h3>
            <p className={`text-xl font-semibold mt-2 ${textColor}`}>{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Summry;
