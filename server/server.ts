import "dotenv/config";
import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import type { Request, Response, NextFunction } from "express";
import contactRoutes from "./routes/contact";
import quotesEmailRoutes from "./routes/quotes-email";
import analyticsRoutes from "./routes/analyticsRoutes";

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// API Routes
app.use("/api/contact", contactRoutes);
app.use("/api/quotes", quotesEmailRoutes);
app.use("/api", analyticsRoutes);

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Serve Vite build output
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, "../dist");
app.use(express.static(distDir));

// SPA fallback to index.html for client-side routing
app.get("*", (_req, res) => {
  res.sendFile(path.join(distDir, "index.html"));
});

// Error handler (keep last)
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Server error:", err);
  res
    .status(500)
    .json({ success: false, error: "Server error", details: err?.message || String(err) });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
