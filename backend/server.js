const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const {
  analyzeCodeComplexity,
  apiProvider,
} = require("./services/geminiService");
const fs = require("fs");
const path = require("path");

// Load environment variables
dotenv.config();

// Create express app
const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration
const corsOptions = {
  origin: process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(",")
    : "*",
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json({ limit: "10mb" })); // Larger limit for code submissions

// Add error handling middleware for invalid JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    console.error("Bad JSON:", err);
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }
  next(err);
});

// API Routes
app.get("/api", (req, res) => {
  res.json({
    message: "TimeSpace API is running",
    version: "1.0.0",
    status: "ok",
    provider: apiProvider,
  });
});

// Analyze code endpoint
app.post("/api/analyze", async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: "Code is required" });
    }

    const analysisResult = await analyzeCodeComplexity(code);
    res.json(analysisResult);
  } catch (error) {
    console.error("Error analyzing code:", error.message);
    res.status(500).json({
      error: error.message || "Failed to analyze code",
      details:
        process.env.NODE_ENV === "development" ? error.toString() : undefined,
      timestamp: new Date().toISOString(),
    });
  }
});

// // Error handling for 404 routes
// app.use((req, res) => {
//   res.status(404).json({ error: "Route not found" });
// });

// // Global error handler
// app.use((err, req, res, next) => {
//   console.error("Unhandled error:", err);
//   res.status(500).json({
//     error: "Internal server error",
//     details:
//       process.env.NODE_ENV === "development" ? err.toString() : undefined,
//   });
// });

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Using ${apiProvider} for code analysis`);
});
