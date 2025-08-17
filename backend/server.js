import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

// Load env file
dotenv.config({ path: "./backend/.env" });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Root route (to check if server is alive)
app.get("/", (req, res) => {
  res.send("✅ API is running...");
});

// ------------------------------------
// Example Auth Routes
// ------------------------------------
app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body;
  res.json({
    message: "User registered successfully",
    user: { name, email },
  });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  res.json({
    message: "Login successful",
    token: "fake-jwt-token-123",
    email,
  });
});

// ------------------------------------
// Example Product Routes
// ------------------------------------
let products = [];

app.post("/api/products", (req, res) => {
  const product = { id: products.length + 1, ...req.body };
  products.push(product);
  res.json({ message: "Product created", product });
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

// ------------------------------------
// Example Order Routes
// ------------------------------------
let orders = [];

app.post("/api/orders", (req, res) => {
  const order = { id: orders.length + 1, ...req.body };
  orders.push(order);
  res.json({ message: "Order placed", order });
});

// ------------------------------------
// MongoDB Connection + Server Start
// ------------------------------------
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI) // ✅ Removed deprecated options
  .then(() => {
    console.log("✅ MongoDB connected!");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error.message);
  });
