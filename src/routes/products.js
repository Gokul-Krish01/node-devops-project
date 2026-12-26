
const express = require("express");

const router = express.Router();

let products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 }
];

// GET all products
router.get("/", (req, res) => {
  res.json({
    success: true,
    data: products
  });
});

// POST new product
router.post("/", (req, res) => {
  const { name, price } = req.body;

  if (!name || typeof price !== "number" || price <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid name and positive price are required"
    });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price
  };

  products.push(newProduct);

  res.status(201).json({
    success: true,
    data: newProduct
  });
});

module.exports = router;
