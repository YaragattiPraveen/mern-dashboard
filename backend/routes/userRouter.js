import { Router } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  getUserData,
  deleteUser,
  updateUser,
  getAllUsers,
} from "../controllers/authController.js";
import { upload } from "../middleware/validateRequest.js";
import { verifyJWT } from "../middleware/authMiddleware.js";
import loginLimiter from "../middleware/LoginLimiter.js";


const userRouter = Router();

// Register (with profile image upload)
userRouter.post("/register", upload.fields([{ name: "profileImg", maxCount: 1 }]), registerUser);

// Login
userRouter.post("/login", loginLimiter, loginUser);

// ** Protected Routes ** \\
// Logout
userRouter.post("/logout", verifyJWT, logoutUser);

// Get logged-in user data
userRouter.get("/user-profile", verifyJWT, getUserData);

// Update user profile
userRouter.put("/update", verifyJWT, upload.fields([{ name: "profileImg", maxCount: 1 }]), updateUser);

// Delete user account
userRouter.delete("/delete", verifyJWT, deleteUser);

// Paginated Api
userRouter.get("/users", verifyJWT, getAllUsers);

export default userRouter;
