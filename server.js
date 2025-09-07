import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDatabase from "./config/database.js";
import postRoutes from "./routes/postRouter.js";

dotenv.config();

const app = express();

// Connect DB first
await connectDatabase();

// Middleware
app.use(cors());
app.use(express.json());

// Health route
app.get("/", (req, res) => {
  res.json({ status: "Server is running" });
});

// API routes
app.use("/api/posts", postRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error("Error:", err.stack || err);
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
