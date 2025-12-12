// backend/server.js
// Entry point for the Network Monitoring Dashboard backend.
// Loads environment variables, connects to MongoDB, and starts the Express server.

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const deviceRoutes = require("./routes/deviceRoutes");
const deviceController = require("./controllers/deviceController");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Connect DB
connectDB(process.env.MONGO_URI);

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));


// API routes
app.use("/api", deviceRoutes);

// Periodic device status check
const interval = parseInt(process.env.PING_INTERVAL || 60000);
setInterval(deviceController.updateAllStatuses, interval);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
