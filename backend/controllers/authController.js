import User from "../models/User.js";
import uploadOnCloudinary from "../utils/cloudinary.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import generateToken from "../utils/Jwt.js";
import AsyncHandler from "../utils/AsyncHandler.js";
import jwt from "jsonwebtoken";
import redisClient from "../config/redisClient.js"; // ✅ Redis client import

// ✅ Register User
export const registerUser = AsyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, "All fields (name, email, password) are required!");
  }

  const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

  if (!strongPasswordRegex.test(password)) {
    throw new ApiError(
      400,
      "Password must include uppercase, lowercase, number & special character (min 8 chars)."
    );
  }

  const existedUser = await User.findOne({ email });
  if (existedUser) {
    throw new ApiError(409, "User with this email already exists!");
  }

  const profileLocalPath = req.files?.profileImg?.[0]?.path;
  if (!profileLocalPath)
    throw new ApiError(400, "Profile image file is required!");

  const profileCloudinaryData = await uploadOnCloudinary(profileLocalPath);
  if (!profileCloudinaryData)
    throw new ApiError(400, "Profile image upload failed!");

  const user = await User.create({
    name,
    email,
    password,
    profileImg: profileCloudinaryData.secure_url,
  });

  const token = generateToken(user._id);

  // ✅ Store session in Redis (7-day expiry)
  await redisClient.set(`session:${user._id}`, token, "EX", 7 * 24 * 60 * 60);

  const loggedInUser = await User.findById(user._id).select("-password");

  return res
    .status(201)
    .cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .json(new ApiResponse(201, loggedInUser, "User registered successfully!"));
});

// ✅ Login User
export const loginUser = AsyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required!");
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password!");
  }

  const token = jwt.sign({ _id: user._id }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "1d",
  });

  // ✅ Store user session in Redis
  await redisClient.set(`session:${user._id}`, token, "EX", 7 * 24 * 60 * 60);

  const loggedInUser = await User.findById(user._id).select(
    "-password -createdAt -updatedAt"
  );

  return res
    .status(200)
    .cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    })
    .json(new ApiResponse(200, { token, user: loggedInUser }, "Login successful!"));
});

// ✅ Logout User
export const logoutUser = AsyncHandler(async (req, res) => {
  const userId = req.user?._id;

  // ✅ Remove user session from Redis
  if (userId) await redisClient.del(`session:${userId}`);

  return res
    .status(200)
    .clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      path: "/",
    })
    .json(new ApiResponse(200, {}, "User logged out successfully!"));
});

// ✅ Get Logged-in User Data
export const getUserData = AsyncHandler(async (req, res) => {
  const userId = req.user._id;
  const user = await User.findById(userId).select("-password");

  if (!user) throw new ApiError(404, "User not found!");

  return res
    .status(200)
    .json(new ApiResponse(200, user, "User data fetched successfully!"));
});

// ✅ Update Logged-in User
export const updateUser = AsyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { name, password } = req.body;
  let updatedFields = {};

  if (name) updatedFields.name = name;
  if (password) {
    const strongPasswordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;
    if (!strongPasswordRegex.test(password)) {
      throw new ApiError(
        400,
        "Password must include uppercase, lowercase, number & special character (min 8 chars)."
      );
    }
    updatedFields.password = password;
  }

  const profileLocalPath = req.files?.profileImg?.[0]?.path;
  if (profileLocalPath) {
    const profileCloudinaryData = await uploadOnCloudinary(profileLocalPath);
    if (profileCloudinaryData?.secure_url)
      updatedFields.profileImg = profileCloudinaryData.secure_url;
  }

  const updatedUser = await User.findByIdAndUpdate(userId, updatedFields, {
    new: true,
  }).select("-password");

  return res
    .status(200)
    .json(new ApiResponse(200, updatedUser, "User profile updated successfully!"));
});

// ✅ Delete Logged-in User
export const deleteUser = AsyncHandler(async (req, res) => {
  const userId = req.user._id;
  const user = await User.findById(userId);

  if (!user) throw new ApiError(404, "User not found!");

  await User.findByIdAndDelete(userId);

  // ✅ Remove user session from Redis
  await redisClient.del(`session:${userId}`);

  return res
    .status(200)
    .clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      path: "/",
    })
    .json(new ApiResponse(200, {}, "User account deleted successfully!"));
});

// Get all users (admin) with pagination
export const getAllUsers = AsyncHandler(async (req, res) => {
  let { page = 1, limit = 10 } = req.query;
  page = parseInt(page);
  limit = parseInt(limit);

  if (page < 1) page = 1;
  if (limit < 1) limit = 10;

  const skip = (page - 1) * limit;

  const totalRecords = await User.countDocuments();
  const users = await User.find()
    .select("-password") // exclude password
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const totalPages = Math.ceil(totalRecords / limit);

  return res.status(200).json(
    new ApiResponse(200, {
      page,
      limit,
      totalPages,
      totalRecords,
      users,
    }, "Users fetched successfully!")
  );
});

