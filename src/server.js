const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory storage: a normal array. It resets when the server restarts.
let products = [
  { id: 1, make: "Toyota", model: "Corolla", year: 2022, price: 18500 },
  { id: 2, make: "Honda", model: "Civic", year: 2021, price: 17000 },
];

let nextId = 3;

// Returns an error message if a field is missing or invalid, otherwise null
const validateProduct = ({ make, model, year, price }) => {
  if (typeof make !== "string" || make.trim() === "")
    return "make must be a non-empty string";
  if (typeof model !== "string" || model.trim() === "")
    return "model must be a non-empty string";
  if (!Number.isInteger(year)) return "year must be a whole number";
  if (typeof price !== "number" || price < 0)
    return "price must be a number, 0 or more";
  return null;
};

// ROUTES

// CREATE a product
app.post("/products", (req, res) => {
  const { make, model, year, price } = req.body || {};

  const error = validateProduct({ make, model, year, price });
  if (error) {
    return res.status(400).json({ message: error });
  }

  const product = { id: nextId, make, model, year, price };
  nextId++;
  products.push(product);

  res.status(201).json(product);
});

// GET all products
app.get("/products", (req, res) => {
  res.json(products);
});

// GET one product by ID
app.get("/products/:id", (req, res) => {
  // req.params.id is a string, so turn it into a number first
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

// UPDATE a product
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  // Fields that were not sent keep their current value
  const {
    make = product.make,
    model = product.model,
    year = product.year,
    price = product.price,
  } = req.body || {};

  // Check everything before changing anything
  const error = validateProduct({ make, model, year, price });
  if (error) {
    return res.status(400).json({ message: error });
  }

  Object.assign(product, { make, model, year, price });

  res.json(product);
});

// DELETE a product
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  // Keep every product except the one being deleted
  products = products.filter((p) => p.id !== id);

  res.json({ message: "Product deleted" });
});

// Send a clear JSON error when the request body is not valid JSON
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body is not valid JSON" });
  }
  next(err);
});

// Start the server only when this file is run directly, not when the tests load it
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
