const express = require("express");
const path = require("path");
const cors = require("cors");
const connectDB = require("./config/db"); // make sure db.js exports a function
const authRoutes = require("./routes/auth");
const bookRoutes = require("./routes/books");
const reviewRoutes = require("./routes/reviews");
const errorHandler = require("./middleware/errorhandler");

const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/reviews", reviewRoutes);

// Serve Vite frontend
const frontendDistPath = path.join(__dirname, "../frontend/dist");
app.use(express.static(frontendDistPath));

// Wildcard route (must be last)
app.use((req, res) => {
  res.sendFile(path.join(frontendDistPath, "index.html"));
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
