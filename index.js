import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./src/config/db.js";
import authRoutes from "./src/routes/auth.routes.js";
import todoRoutes from "./src/routes/todo.routes.js";
import errorHandler from "./src/middleware/errorHandler.js";

dotenv.config();

const app = express();

// ── Global middleware ──────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Routes ─────────────────────────────────────────────────────────────────
app.use("/api/auth",  authRoutes);
app.use("/api/todos", todoRoutes);

// ── 404 handler ────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.path} not found` });
});

// ── Global error handler (must be last) ────────────────────────────────────
app.use(errorHandler);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on PORT ${port}`));
