import { Router } from "express";

import { addTransaction, deleteTransaction, getAllTransactions, getUserTransactions, updateTransaction } from "../controllers/dashboardController.js";
import { verifyJWT } from "../middleware/authMiddleware.js";

const transactionRouter = Router();

// Protect this route with JWT
// Create a transaction
transactionRouter.route("/add").post(verifyJWT, addTransaction);

// Get all transactions (admin-level)
transactionRouter.route("/all").get(verifyJWT,getAllTransactions)

// Get only logged-in user's transactions
transactionRouter.route("/my-transactions").get(verifyJWT, getUserTransactions)

// Update a transaction (only by creator)
transactionRouter.route("/:id").put(verifyJWT, updateTransaction);

// Delete a transaction (only by creator)
transactionRouter.route("/:id").delete(verifyJWT, deleteTransaction);

export default transactionRouter;
