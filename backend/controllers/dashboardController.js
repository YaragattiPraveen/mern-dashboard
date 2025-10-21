import Transaction from "../models/Transaction.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import AsyncHandler from "../utils/AsyncHandler.js";
import redisClient from "../config/redisClient.js";

// Helper to check Redis session
const checkSession = async (userId) => {
  const session = await redisClient.get(`session:${userId}`);
  if (!session) throw new ApiError(401, "Session expired or invalid. Please log in again!");
};

// ✅ Add Transaction
export const addTransaction = AsyncHandler(async (req, res) => {
  const userId = req.user._id;
  await checkSession(userId);

  const { title, amount, category, type, date } = req.body;

  if (!title || !amount || !category || !type) {
    throw new ApiError(400, "All fields (title, amount, category, type) are required!");
  }

  const validTypes = ["income", "expense"];
  if (!validTypes.includes(type.toLowerCase())) {
    throw new ApiError(400, "Invalid transaction type! Use 'income' or 'expense'.");
  }

  const transaction = await Transaction.create({
    userId,
    title,
    amount,
    category,
    type,
    date: date ? new Date(date) : new Date(),
  });

  return res
    .status(201)
    .json(new ApiResponse(201, transaction, "Transaction added successfully!"));
});

// ✅ Get all transactions (with pagination)
export const getAllTransactions = AsyncHandler(async (req, res) => {
  const userId = req.user._id;
  await checkSession(userId);

  let { page = 1, limit = 10 } = req.query;
  page = parseInt(page);
  limit = parseInt(limit);

  const total = await Transaction.countDocuments();
  const transactions = await Transaction.find()
    .sort({ date: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  return res.status(200).json(
    new ApiResponse(200, {
      transactions,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      totalRecords: total,
    }, "Transactions fetched successfully!")
  );
});

// ✅ Get logged-in user's transactions (with pagination)
export const getUserTransactions = AsyncHandler(async (req, res) => {
  const userId = req.user._id;
  await checkSession(userId);

  let { page = 1, limit = 10 } = req.query;
  page = parseInt(page);
  limit = parseInt(limit);

  const total = await Transaction.countDocuments({ userId });
  const userTransactions = await Transaction.find({ userId })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  return res.status(200).json(
    new ApiResponse(200, {
      transactions: userTransactions,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      totalRecords: total,
    }, "User transactions fetched successfully!")
  );
});

// ✅ Update Transaction
export const updateTransaction = AsyncHandler(async (req, res) => {
  const userId = req.user._id;
  await checkSession(userId);

  const { id } = req.params;
  const { title, amount, category, type, date } = req.body;

  const transaction = await Transaction.findById(id);
  if (!transaction) throw new ApiError(404, "Transaction not found!");
  if (transaction.userId.toString() !== userId.toString()) {
    throw new ApiError(403, "You are not authorized to update this transaction!");
  }

  if (title) transaction.title = title;
  if (amount) transaction.amount = amount;
  if (category) transaction.category = category;
  if (type) {
    const validTypes = ["income", "expense"];
    if (!validTypes.includes(type.toLowerCase())) {
      throw new ApiError(400, "Invalid transaction type! Use 'income' or 'expense'.");
    }
    transaction.type = type;
  }
  if (date) transaction.date = new Date(date);

  await transaction.save();

  return res.status(200)
    .json(new ApiResponse(200, transaction, "Transaction updated successfully!"));
});

// ✅ Delete Transaction
export const deleteTransaction = AsyncHandler(async (req, res) => {
  const userId = req.user._id;
  await checkSession(userId);

  const { id } = req.params;
  const transaction = await Transaction.findById(id);
  if (!transaction) throw new ApiError(404, "Transaction not found!");
  if (transaction.userId.toString() !== userId.toString()) {
    throw new ApiError(403, "You are not authorized to delete this transaction!");
  }

  await transaction.deleteOne();
  return res.status(200)
    .json(new ApiResponse(200, null, "Transaction deleted successfully!"));
});
