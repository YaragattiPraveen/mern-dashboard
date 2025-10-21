import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useTheme } from "../../Context/ThemeContext";
import type { TransactionFormData } from "../Typescript/TypescriptTypes";

const Accounts: React.FC = () => {
  const { theme } = useTheme();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TransactionFormData>();

  const onSubmit = async (data: TransactionFormData) => {
    try {
      const response = await fetch(
        `http://localhost:8000/api/v1/transactions/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add transaction");
      }

      toast.success("Transaction added successfully!");
      reset();
    } catch (error: unknown) {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong!");
      console.error("Error adding transaction:", error);
    }
  };

  const textColor = theme === "light" ? "text-white" : "text-black";
  const subTextColor = theme === "light" ? "text-white" : "text-black";

  return (
    <div className="p-10 w-full space-y-4">
      <h1 className={`text-2xl font-semibold mb-6 ${textColor}`}>
        Accounts Overview
      </h1>

      {/* Total Balance */}
      <div className="shadow-md rounded-xl p-6 text-center">
        <h2 className={`${subTextColor} text-sm font-medium`}>Total Balance</h2>
        <p className={`${textColor} text-2xl font-semibold mt-2`}>₹4,45,500</p>
      </div>

      {/* Add Transaction Form */}
      <div className="shadow-md rounded-xl p-6">
        <h3 className={`${textColor} text-lg font-semibold mb-4`}>
          Add New Transaction
        </h3>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className={`${subTextColor} block text-sm font-medium mb-1`}
            >
              Title
            </label>
            <input
              id="title"
              type="text"
              {...register("title", { required: "Title is required" })}
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "title-error" : undefined}
              className="w-full p-2 border rounded-lg outline-none"
              placeholder="Enter transaction title"
              autoComplete="off"
            />
            {errors.title && (
              <p
                id="title-error"
                className="text-red-500 text-sm mt-1"
                role="alert"
              >
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label
              htmlFor="amount"
              className={`${subTextColor} block text-sm font-medium mb-1`}
            >
              Amount
            </label>
            <input
              id="amount"
              type="number"
              {...register("amount", { required: "Amount is required" })}
              aria-invalid={!!errors.amount}
              aria-describedby={errors.amount ? "amount-error" : undefined}
              className="w-full p-2 border rounded-lg outline-none"
              placeholder="Enter amount"
            />
            {errors.amount && (
              <p
                id="amount-error"
                className="text-red-500 text-sm mt-1"
                role="alert"
              >
                {errors.amount.message}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className={`${subTextColor} block text-sm font-medium mb-1`}
            >
              Category
            </label>
            <input
              id="category"
              type="text"
              {...register("category", { required: "Category is required" })}
              aria-invalid={!!errors.category}
              aria-describedby={errors.category ? "category-error" : undefined}
              className="w-full p-2 border rounded-lg outline-none"
              placeholder="e.g. Food, Salary"
            />
            {errors.category && (
              <p
                id="category-error"
                className="text-red-500 text-sm mt-1"
                role="alert"
              >
                {errors.category.message}
              </p>
            )}
          </div>

          {/* Type */}
          <div>
            <label
              htmlFor="type"
              className={`${subTextColor} block text-sm font-medium mb-1`}
            >
              Type
            </label>
            <select
              id="type"
              {...register("type", { required: "Type is required" })}
              aria-invalid={!!errors.type}
              aria-describedby={errors.type ? "type-error" : undefined}
              className="w-full p-2 border rounded-lg outline-none"
            >
              <option value="">Select Type</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            {errors.type && (
              <p
                id="type-error"
                className="text-red-500 text-sm mt-1"
                role="alert"
              >
                {errors.type.message}
              </p>
            )}
          </div>

          {/* Date */}
          <div>
            <label
              htmlFor="date"
              className={`${subTextColor} block text-sm font-medium mb-1`}
            >
              Date
            </label>
            <input
              id="date"
              type="date"
              {...register("date", { required: "Date is required" })}
              aria-invalid={!!errors.date}
              aria-describedby={errors.date ? "date-error" : undefined}
              className="w-full p-2 border rounded-lg outline-none"
            />
            {errors.date && (
              <p
                id="date-error"
                className="text-red-500 text-sm mt-1"
                role="alert"
              >
                {errors.date.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition focus:outline focus:outline-2 focus:outline-blue-500"
          >
            Add Transaction
          </button>
        </form>
      </div>
    </div>
  );
};

export default Accounts;
