import { emitTransactionEvent } from "../../utils/socketHandler";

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

  // ✅ Emit WebSocket event to this user
  emitTransactionEvent(userId, "transactionAdded", transaction);

  return res
    .status(201)
    .json(new ApiResponse(201, transaction, "Transaction added successfully!"));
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

  // ✅ Emit WebSocket event to this user
  emitTransactionEvent(userId, "transactionUpdated", transaction);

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

  // ✅ Emit WebSocket event to this user
  emitTransactionEvent(userId, "transactionDeleted", { id });

  return res.status(200)
    .json(new ApiResponse(200, null, "Transaction deleted successfully!"));
});
