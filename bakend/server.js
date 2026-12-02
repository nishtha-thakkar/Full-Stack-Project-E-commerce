const express = require("express");
const dotenv = require("dotenv");
const cookieParse = require("cookie-parser");
const path = require("path");
const cors = require("cors");

dotenv.config();

const { connectDataBase } = require("./src/db/db");
const authRoutes = require("./src/routes/authRoutes");
const productRoutes = require("./src/routes/productRoutes");
const cartRoutes = require("./src/routes/cartRoutes");
const orderRoutes = require("./src/routes/orderRoutes");

const app = express();

// CORS Configuration
app.use(cors({
  origin: ["http://localhost:5173",
           "http://localhost:4173"

  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true
}));

// Middleware
app.use(express.json());
app.use(cookieParse());

// Test API
app.get("/test", (req, res) => {
  res.send("Server is working");
});

// Existing API Routes
app.use("/giva/website", authRoutes);
app.use("/giva/website/product", productRoutes);
app.use("/giva/website/cart", cartRoutes);
app.use("/giva/website/order", orderRoutes);

// Unknown API routes
app.use("/giva/website", (req, res) => {
  res.status(404).json({
    message: "API route not found"
  });
});

// ===============================
// Frontend Production Deployment
// ===============================

if (process.env.NODE_ENV === "production") {

  const frontendPath = path.join(
    __dirname,
    "../frontend/dist"
  );

  // React build serve karva mate
  app.use(express.static(frontendPath));

  // React Router na pages mate
  app.get("/{*splat}", (req, res) => {
    res.sendFile(
      path.join(frontendPath, "index.html")
    );
  });
}

// Server Port
const PORT = process.env.PORT || 8080;

// Start Server
const startServer = async () => {
  try {

    console.log("Connecting to database...");

    await connectDataBase();

    console.log("Database connected successfully.");

    const server = app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });

    server.on("error", (error) => {
      console.error("HTTP server error:", error);
    });

  } catch (error) {

    console.error("Server startup failed:", error);

    process.exit(1);
  }
};

startServer();