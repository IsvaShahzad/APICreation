const express = require('express');
const router = express.Router();

let admins = [
  { id: 1, name: "Isva", email: "isva@example.com", role: "Admin" },
  { id: 2, name: "Adeen", email: "adeen@example.com", role: "Admin" },
  { id: 3, name: "Har", email: "har@example.com", role: "Admin" }
];

// GET all admins
router.get('/', (req, res) => {
  res.json(admins);
});

// GET single admin
router.get('/:id', (req, res) => {
  const admin = admins.find(u => u.id == req.params.id);
  if (!admin) return res.status(404).json({ message: "Admin not found" });
  res.json(admin);
});

// POST new admin
router.post('/', (req, res) => {
  const admin = req.body;
  if (admins.some(u => u.id === admins.id)) {
    return res.status(400).json({ message: "Admin ID already exists" });
  }
  admins.push(admin);
  res.status(201).json(admin);
});

// PUT update admin
router.put('/:id', (req, res) => {
  const admin = admins.find(u => u.id == req.params.id);
  if (!admin) return res.status(404).json({ message: "Admin not found" });

  // update fields sent in the body
  Object.assign(admin, req.body);
  res.json(admin);
});

// DELETE user
router.delete('/:id', (req, res) => {
  const index = admins.findIndex(u => u.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Admin not found" });

  const deleted = admins.splice(index, 1);
  res.json({ message: "Admin deleted", admin: deleted[0] });
});

module.exports = router;
