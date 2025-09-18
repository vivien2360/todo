import express from "express";
import { db } from "./db.js";

const router = express.Router();

// Get all todos
router.get("/todos", (req, res) => {
  const q = "SELECT * FROM todos";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

// Get single todo by id
router.get("/todos/:id", (req, res) => {
  const q = "SELECT * FROM todos WHERE id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data[0]);
  });
});

// Add new todo
router.post("/todos", (req, res) => {
  const q = "INSERT INTO todos (title, description) VALUES (?, ?)";
  const { title, description } = req.body;
  db.query(q, [title, description], (err, data) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Todo created", id: data.insertId });
  });
});

// Update todo
router.put("/todos/:id", (req, res) => {
  const q = "UPDATE todos SET title = ?, description = ?, status = ? WHERE id = ?";
  const { title, description, status } = req.body;
  db.query(q, [title, description, status, req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Todo updated" });
  });
});

// Delete todo
router.delete("/todos/:id", (req, res) => {
  const q = "DELETE FROM todos WHERE id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Todo deleted" });
  });
});

export default router;
