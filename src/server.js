
const express = require("express");
const productsRouter = require("./routes/products");

const app = express();

app.use(express.json());

// Request logger
app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    console.log(JSON.stringify({
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      duration_ms: Date.now() - start,
      timestamp: new Date().toISOString()
    }));
  });

  next();
});

// Home API
app.get("/", (req, res) => {
  res.json({
    message: "Node DevOps Project is running!"
  });
});

// Health API
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "node-api"
  });
});

// Products API
app.use("/products", productsRouter);

// Simulate error
app.get("/error", (req, res, next) => {
  next(new Error("Simulated application error"));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(JSON.stringify({
    level: "error",
    message: err.message,
    timestamp: new Date().toISOString()
  }));

  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});

module.exports = app;

// Start server
if (require.main === module) {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}
