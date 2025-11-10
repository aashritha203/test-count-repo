// server.js
const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.static("public"));
app.use(express.json());

const products = [
  {
    name: "Smartphone",
    price: 19999,
    rating: 4.5,
    image: "https://via.placeholder.com/200x150?text=Smartphone"
  },
  {
    name: "Headphones",
    price: 1499,
    rating: 4.2,
    image: "https://via.placeholder.com/200x150?text=Headphones"
  },
  {
    name: "Running Shoes",
    price: 2499,
    rating: 4.7,
    image: "https://via.placeholder.com/200x150?text=Shoes"
  }
];

// In-memory cart
let cart = [];

// API: Get product list
app.get("/api/products", (req, res) => {
  res.json(products);
});

// API: Add to cart
app.post("/api/cart", (req, res) => {
  const { name } = req.body;
  const product = products.find(p => p.name === name);
  if (product) {
    cart.push(product);
    res.json({ success: true, message: `${name} added to cart.` });
  } else {
    res.status(404).json({ success: false, message: "Product not found" });
  }
});

// API: Get cart
app.get("/api/cart", (req, res) => {
  res.json(cart);
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
