require("dotenv").config();
const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

// Serve frontend static files
app.use(express.static(path.join(__dirname, "../frontend")));

// Test API endpoint
app.get("/api/ping", (req, res) => {
  res.json({ message: "Backend is working 🚀" });
});

// Listen on all interfaces (0.0.0.0) to allow external access
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
