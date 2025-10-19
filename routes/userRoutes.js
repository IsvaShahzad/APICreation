const express = require('express');
const router = express.Router();

let users = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "User" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "User" },
  { id: 3, name: "Charlie", email: "charlie@example.com", role: "User" }
];

// GET all users
router.get('/', (req, res) => {
  res.json(users);
});

// GET single user
router.get('/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// POST new user
router.post('/', (req, res) => {
  const user = req.body;
  if (users.some(u => u.id === user.id)) {
    return res.status(400).json({ message: "User ID already exists" });
  }
  users.push(user);
  res.status(201).json(user);
});

// PUT update user
router.put('/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  // update fields sent in the body
  Object.assign(user, req.body);
  res.json(user);
});

// DELETE user
router.delete('/:id', (req, res) => {
  const index = users.findIndex(u => u.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "User not found" });

  const deleted = users.splice(index, 1);
  res.json({ message: "User deleted", user: deleted[0] });
});

module.exports = router;
