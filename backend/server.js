// backend/server.js
import express from "express";
import dotenv from "dotenv";
import path from "path";

// Load environment variables from a specific path
dotenv.config({ path: path.resolve("./backend/.env") });

// Debug environment variables
console.log("PORT:", process.env.PORT ? process.env.PORT : "❌ Missing");
console.log("MONGO_URI:", process.env.MONGO_URI ? "Loaded ✅" : "❌ Missing");
console.log("JWT_SECRET:", process.env.JWT_SECRET ? "Loaded ✅" : "❌ Missing");

import cors from "cors";
import morgan from "morgan";
import connectDB from "./db.js";

// Import routes
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import postRoutes from "./routes/posts.js";
import messageRoutes from "./routes/messages.js";
import notificationRoutes from "./routes/notifications.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/notifications", notificationRoutes);

// Test endpoint
app.get("/", (req, res) => res.send("SociaNova API is running"));

// Connect DB and start server
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  })
  .catch((err) => console.error(err));
