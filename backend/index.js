import dotenv from "dotenv";
dotenv.config();

import connectDb from "./config/db.js";
import { app, server } from "./app.js"; // ✅ import server

// Connect to MongoDB
connectDb()
  .then(() => {
    server.listen(process.env.PORT || 8000, () => {
      console.log(`⚙️ Server is running at port: ${process.env.PORT || 8000}`);
    });
  })
  .catch((error) => {
    console.log("❌ MongoDB connection failed!", error);
  });
