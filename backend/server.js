import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { db } from "./db.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Create table
db.query(
  `CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    price DECIMAL(10,2),
    category VARCHAR(100)
  )`,
  (err) => {
    if (err) console.error(err);
  }
);

// Get all
app.get("/api/products", (req, res) => {
  db.query("SELECT * FROM products", (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

// Add
app.post("/api/products", (req, res) => {
  const { name, price, category } = req.body;
  db.query(
    "INSERT INTO products (name, price, category) VALUES (?, ?, ?)",
    [name, price, category],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Product added" });
    }
  );
});

// Update
app.put("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const { name, price, category } = req.body;
  db.query(
    "UPDATE products SET name=?, price=?, category=? WHERE id=?",
    [name, price, category, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Product updated" });
    }
  );
});

// Delete
app.delete("/api/products/:id", (req, res) => {
  db.query("DELETE FROM products WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Product deleted" });
  });
});

app.listen(5000, () => console.log("🚀 Backend running on http://localhost:5000"));
