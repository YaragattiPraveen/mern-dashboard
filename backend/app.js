import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./routes/userRouter.js";
import transactionRouter from "./routes/dashboardRouter.js";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app); // Wrap Express in HTTP server

// ✅ Socket.IO setup
export const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// ✅ WebSocket connection
io.on("connection", (socket) => {
  console.log("WebSocket client connected:", socket.id);

  socket.on("joinRoom", (userId) => {
    if (userId) socket.join(userId); // Each user joins a room
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// {
//     origin: "http://localhost:5173", // <-- your frontend URL
//     credentials: true,               // <-- allow sending cookies
//   }

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());

// Routes
app.use("/api/v1/users", userRouter);
app.use("/api/v1/transactions", transactionRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Something went wrong!";
  const errors = err.errors || [];

  res.status(statusCode).json({
    success: false,
    message,
    errors,
    data: null,
  });
});

export { app, server }; // ✅ export both app and server
